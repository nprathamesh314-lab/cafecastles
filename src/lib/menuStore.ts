import { useSyncExternalStore } from "react";
import { FULL_MENU, MenuItem } from "@/data/fullMenu";
import { supabase } from "@/integrations/supabase/client";

const STORAGE_KEY = "cc_custom_menu_v1";
const CONFIG_STORAGE_KEY = "cc_order_config_v1";

type MenuMap = Record<string, MenuItem[]>;

let cachedMenu: MenuMap | null = null;
const listeners = new Set<() => void>();
let remoteHydrated = false;

function loadMenu(): MenuMap {
  if (cachedMenu) return cachedMenu;
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        cachedMenu = JSON.parse(raw) as MenuMap;
        return cachedMenu;
      }
    } catch {
      // Fallback to default menu
    }
  }
  cachedMenu = FULL_MENU;
  return cachedMenu;
}

async function syncRemoteKey(key: string, value: unknown) {
  try {
    await supabase
      .from("site_config" as never)
      .upsert({ key, value } as never, { onConflict: "key" } as never);
  } catch {
    // Graceful fallback to localStorage if table doesn't exist
  }
}

async function hydrateFromSupabase() {
  if (remoteHydrated || typeof window === "undefined") return;
  remoteHydrated = true;
  try {
    const { data, error } = await supabase
      .from("site_config" as never)
      .select("key, value")
      .in("key", [STORAGE_KEY, CONFIG_STORAGE_KEY]);

    if (error || !Array.isArray(data)) return;

    for (const row of data as Array<{ key: string; value: unknown }>) {
      if (row.key === STORAGE_KEY && row.value && typeof row.value === "object") {
        cachedMenu = row.value as MenuMap;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cachedMenu));
        listeners.forEach((l) => l());
      }
      if (row.key === CONFIG_STORAGE_KEY && row.value && typeof row.value === "object") {
        cachedConfig = { ...DEFAULT_ORDER_CONFIG, ...(row.value as Partial<OrderPageConfig>) };
        localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(cachedConfig));
        configListeners.forEach((l) => l());
      }
    }
  } catch {
    // Ignore if site_config table is not provisioned
  }
}

if (typeof window !== "undefined") {
  void hydrateFromSupabase();
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      cachedMenu = null;
      listeners.forEach((l) => l());
    }
    if (e.key === CONFIG_STORAGE_KEY) {
      cachedConfig = null;
      configListeners.forEach((l) => l());
    }
  });
}

function saveMenu(next: MenuMap) {
  cachedMenu = next;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  void syncRemoteKey(STORAGE_KEY, next);
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useMenuData(): MenuMap {
  return useSyncExternalStore(subscribe, loadMenu, () => FULL_MENU);
}

export function addMenuItem(category: string, item: MenuItem) {
  const current = loadMenu();
  const existing = current[category] || [];
  saveMenu({
    ...current,
    [category]: [item, ...existing],
  });
}

export function updateMenuItem(category: string, index: number, patch: Partial<MenuItem>) {
  const current = loadMenu();
  const list = [...(current[category] || [])];
  if (!list[index]) return;
  list[index] = { ...list[index], ...patch };
  saveMenu({
    ...current,
    [category]: list,
  });
}

export function deleteMenuItem(category: string, index: number) {
  const current = loadMenu();
  const list = (current[category] || []).filter((_, i) => i !== index);
  saveMenu({
    ...current,
    [category]: list,
  });
}

export function resetMenuToDefault() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
  cachedMenu = FULL_MENU;
  void syncRemoteKey(STORAGE_KEY, FULL_MENU);
  listeners.forEach((l) => l());
}

export interface OrderPageConfig {
  greeting: string;
  headline: string;
  deliveryLocation: string;
  deliveryTime: string;
  isOpen: boolean;
  chefPickName: string;
  chefPickDesc: string;
  chefPickPrice: string;
  promoText: string;
}

export const DEFAULT_ORDER_CONFIG: OrderPageConfig = {
  greeting: "GOOD EVENING",
  headline: "What are you craving today?",
  deliveryLocation: "Kharadi, Pune",
  deliveryTime: "30-35 min",
  isOpen: true,
  chefPickName: "Cheese Volcano Pizza",
  chefPickDesc:
    "3-layer San Marzano tomato lava with bubbly melted mozzarella, golden sweet corn & basil drizzle.",
  chefPickPrice: "₹349",
  promoText: "FLAT 20% OFF on orders above ₹499 · Code: CASTLE20",
};

let cachedConfig: OrderPageConfig | null = null;
const configListeners = new Set<() => void>();

function loadConfig(): OrderPageConfig {
  if (cachedConfig) return cachedConfig;
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
      if (raw) {
        const parsed: OrderPageConfig = { ...DEFAULT_ORDER_CONFIG, ...JSON.parse(raw) };
        cachedConfig = parsed;
        return parsed;
      }
    } catch {
      // Fallback
    }
  }
  cachedConfig = DEFAULT_ORDER_CONFIG;
  return cachedConfig;
}

export function updateOrderConfig(patch: Partial<OrderPageConfig>) {
  const next = { ...loadConfig(), ...patch };
  cachedConfig = next;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }
  void syncRemoteKey(CONFIG_STORAGE_KEY, next);
  configListeners.forEach((l) => l());
}

function subscribeConfig(listener: () => void) {
  configListeners.add(listener);
  return () => configListeners.delete(listener);
}

export function useOrderConfig(): OrderPageConfig {
  return useSyncExternalStore(subscribeConfig, loadConfig, () => DEFAULT_ORDER_CONFIG);
}
