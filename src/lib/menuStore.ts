import { useSyncExternalStore } from "react";
import { FULL_MENU, MenuItem } from "@/data/fullMenu";

const STORAGE_KEY = "cc_custom_menu_v1";

type MenuMap = Record<string, MenuItem[]>;

let cachedMenu: MenuMap | null = null;
const listeners = new Set<() => void>();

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

function saveMenu(next: MenuMap) {
  cachedMenu = next;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  listeners.forEach((l) => l());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      cachedMenu = null;
      listeners.forEach((l) => l());
    }
  });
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

const CONFIG_STORAGE_KEY = "cc_order_config_v1";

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
  configListeners.forEach((l) => l());
}

function subscribeConfig(listener: () => void) {
  configListeners.add(listener);
  return () => configListeners.delete(listener);
}

export function useOrderConfig(): OrderPageConfig {
  return useSyncExternalStore(subscribeConfig, loadConfig, () => DEFAULT_ORDER_CONFIG);
}
