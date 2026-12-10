import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { RefreshCw, ShieldCheck, LogOut, UtensilsCrossed, Calendar, Plus, Trash2, RotateCcw, BookOpen } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageTransition } from "@/components/PageTransition";
import { useMenuData, addMenuItem, updateMenuItem, deleteMenuItem, resetMenuToDefault, useOrderConfig, updateOrderConfig } from "@/lib/menuStore";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Staff Admin — Classy Castle" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboard,
});

const ADMIN_PASSCODE = import.meta.env.VITE_ADMIN_PASSCODE || "castle2026";
const SESSION_KEY = "cc_admin_authed";

interface OrderRecord {
  id: string;
  customer_name?: string;
  customer_phone?: string;
  total_amount?: number;
  status?: string;
  items?: Array<{ name: string; quantity?: number; qty?: number }>;
  created_at?: string;
}

interface ReservationRecord {
  id: string;
  name?: string;
  phone?: string;
  guests?: number | string;
  booking_date?: string;
  booking_time?: string;
  occasion?: string;
  status?: string;
  created_at?: string;
}

const ORDER_STATUSES = ["Preparing", "Ready", "Delivered", "Cancelled"] as const;
const RESERVATION_STATUSES = ["Confirmed", "Seated", "Completed", "Cancelled"] as const;

function AdminDashboard() {
  const [authed, setAuthed] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<"orders" | "reservations" | "menu">("orders");
  const menuData = useMenuData();
  const orderConfig = useOrderConfig();
  const categories = Object.keys(menuData);
  const [selectedCat, setSelectedCat] = useState(categories[0] || "");
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY) === "1") {
      setAuthed(true);
    }
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const [ordersRes, resvRes] = await Promise.all([
        supabase.from("orders" as never).select("*").order("created_at", { ascending: false }).limit(50),
        supabase.from("reservations" as never).select("*").order("created_at", { ascending: false }).limit(50),
      ]);
      if (ordersRes.error && resvRes.error) {
        setErrorMsg("Could not load data from Supabase. Check table permissions or connection.");
      }
      setOrders((ordersRes.data as OrderRecord[]) || []);
      setReservations((resvRes.data as ReservationRecord[]) || []);
    } catch {
      setErrorMsg("Failed to connect to Supabase.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authed) fetchData();
  }, [authed, fetchData]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === ADMIN_PASSCODE) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setAuthed(true);
      setAuthError("");
    } else {
      setAuthError("Invalid staff passcode.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
    setPasscode("");
  };

  const updateOrderStatus = async (id: string, status: string) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    await supabase.from("orders" as never).update({ status } as never).eq("id", id);
  };

  const updateReservationStatus = async (id: string, status: string) => {
    setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    await supabase.from("reservations" as never).update({ status } as never).eq("id", id);
  };

  if (!authed) {
    return (
      <PageTransition>
        <main className="flex min-h-screen items-center justify-center bg-onyx px-6 pb-28">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-sm rounded-3xl border border-gold/25 bg-black/50 p-8 text-center"
          >
            <ShieldCheck className="mx-auto mb-4 h-10 w-10 text-gold" strokeWidth={1.5} />
            <h1 className="font-display text-3xl text-ivory">Staff Portal</h1>
            <p className="mt-2 text-xs text-ivory/50">Enter staff passcode to manage orders & tables</p>
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Passcode"
              className="mt-6 w-full rounded-xl border border-gold/25 bg-onyx px-4 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
            />
            {authError && <p className="mt-2 text-xs text-red-400">{authError}</p>}
            <button type="submit" className="btn-gold mt-5 w-full justify-center">
              Unlock Dashboard
            </button>
          </form>
        </main>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-onyx px-6 pt-12 pb-32 text-ivory">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/20 pb-6">
            <div>
              <div className="eyebrow">Classy Castle</div>
              <h1 className="font-display text-4xl text-gold-shine">Staff Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={fetchData}
                disabled={loading}
                className="btn-ghost-gold flex items-center gap-2 text-xs"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </button>
              <button
                onClick={handleLogout}
                className="rounded-full border border-ivory/20 px-4 py-2 text-xs text-ivory/70 hover:border-gold/50 hover:text-gold flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Lock
              </button>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={() => setTab("orders")}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-widest transition ${
                tab === "orders"
                  ? "bg-gold text-onyx font-semibold"
                  : "border border-gold/25 text-ivory/70 hover:text-gold"
              }`}
            >
              <UtensilsCrossed className="h-4 w-4" />
              Orders ({orders.length})
            </button>
            <button
              onClick={() => setTab("reservations")}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-widest transition ${
                tab === "reservations"
                  ? "bg-gold text-onyx font-semibold"
                  : "border border-gold/25 text-ivory/70 hover:text-gold"
              }`}
            >
              <Calendar className="h-4 w-4" />
              Reservations ({reservations.length})
            </button>
            <button
              onClick={() => setTab("menu")}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-widest transition ${
                tab === "menu"
                  ? "bg-gold text-onyx font-semibold"
                  : "border border-gold/25 text-ivory/70 hover:text-gold"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Menu Manager
            </button>
          </div>

          {errorMsg && (
            <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-950/30 p-4 text-xs text-red-200">
              {errorMsg}
            </div>
          )}

          {tab === "orders" ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {orders.length === 0 ? (
                <p className="text-sm text-ivory/50">No orders found.</p>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-2xl border border-gold/20 bg-black/40 p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-gold">#{String(order.id).slice(0, 8)}</span>
                        <span className="rounded-full border border-gold/30 px-2.5 py-0.5 text-[11px] text-gold">
                          {order.status || "Pending"}
                        </span>
                      </div>
                      <div className="mt-2 font-medium text-ivory">
                        {order.customer_name || "Guest"} {order.customer_phone ? `· ${order.customer_phone}` : ""}
                      </div>
                      {Array.isArray(order.items) && order.items.length > 0 && (
                        <ul className="mt-2 space-y-1 text-xs text-ivory/60">
                          {order.items.map((it, idx) => (
                            <li key={idx}>
                              {it.quantity ?? it.qty ?? 1}× {it.name}
                            </li>
                          ))}
                        </ul>
                      )}
                      {order.total_amount !== undefined && (
                        <div className="mt-2 text-sm font-display text-gold">₹{order.total_amount}</div>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-gold/10">
                      {ORDER_STATUSES.map((s) => (
                        <button
                          key={s}
                          onClick={() => updateOrderStatus(order.id, s)}
                          className={`rounded-lg px-2.5 py-1 text-[11px] transition ${
                            order.status === s
                              ? "bg-gold text-onyx font-medium"
                              : "border border-gold/20 text-ivory/60 hover:border-gold/50 hover:text-ivory"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : tab === "reservations" ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {reservations.length === 0 ? (
                <p className="text-sm text-ivory/50">No reservations found.</p>
              ) : (
                reservations.map((res) => (
                  <div
                    key={res.id}
                    className="rounded-2xl border border-gold/20 bg-black/40 p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-ivory">{res.name || "Guest"}</span>
                        <span className="rounded-full border border-gold/30 px-2.5 py-0.5 text-[11px] text-gold">
                          {res.status || "Pending"}
                        </span>
                      </div>
                      <div className="mt-1 text-xs text-ivory/60">
                        {res.guests ? `${res.guests} guests` : ""} · {res.booking_date || ""} {res.booking_time || ""}
                      </div>
                      {res.phone && <div className="mt-1 text-xs text-ivory/50">{res.phone}</div>}
                      {res.occasion && <div className="mt-1 text-xs text-gold/80">Occasion: {res.occasion}</div>}
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-gold/10">
                      {RESERVATION_STATUSES.map((s) => (
                        <button
                          key={s}
                          onClick={() => updateReservationStatus(res.id, s)}
                          className={`rounded-lg px-2.5 py-1 text-[11px] transition ${
                            res.status === s
                              ? "bg-gold text-onyx font-medium"
                              : "border border-gold/20 text-ivory/60 hover:border-gold/50 hover:text-ivory"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {/* Order Page Content Editor */}
              <div className="rounded-2xl border border-gold/25 bg-black/40 p-5">
                <h2 className="font-display text-xl text-gold mb-4">Order Page Content</h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <input
                    type="text"
                    placeholder="Greeting (e.g. GOOD EVENING)"
                    value={orderConfig.greeting}
                    onChange={(e) => updateOrderConfig({ greeting: e.target.value })}
                    className="rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Headline"
                    value={orderConfig.headline}
                    onChange={(e) => updateOrderConfig({ headline: e.target.value })}
                    className="rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Delivery Location"
                    value={orderConfig.deliveryLocation}
                    onChange={(e) => updateOrderConfig({ deliveryLocation: e.target.value })}
                    className="rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Delivery Time"
                    value={orderConfig.deliveryTime}
                    onChange={(e) => updateOrderConfig({ deliveryTime: e.target.value })}
                    className="rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Chef Pick Name"
                    value={orderConfig.chefPickName}
                    onChange={(e) => updateOrderConfig({ chefPickName: e.target.value })}
                    className="rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Chef Pick Price"
                    value={orderConfig.chefPickPrice}
                    onChange={(e) => updateOrderConfig({ chefPickPrice: e.target.value })}
                    className="rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-gold focus:border-gold focus:outline-none"
                  />
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Chef Pick Description"
                    value={orderConfig.chefPickDesc}
                    onChange={(e) => updateOrderConfig({ chefPickDesc: e.target.value })}
                    className="rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Promo Banner Text"
                    value={orderConfig.promoText}
                    onChange={(e) => updateOrderConfig({ promoText: e.target.value })}
                    className="rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                  />
                </div>
                <label className="mt-3 inline-flex items-center gap-2 text-xs text-ivory/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={orderConfig.isOpen}
                    onChange={(e) => updateOrderConfig({ isOpen: e.target.checked })}
                    className="accent-gold"
                  />
                  Restaurant Open Now
                </label>
              </div>

              {/* Add New Dish */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newName.trim() || !newPrice.trim() || !selectedCat) return;
                  const priceStr = newPrice.startsWith("₹") ? newPrice : `₹${newPrice}`;
                  addMenuItem(selectedCat, {
                    name: newName.trim(),
                    price: priceStr,
                    category: selectedCat,
                    desc: newDesc.trim() || "Chef's special preparation",
                  });
                  setNewName("");
                  setNewPrice("");
                  setNewDesc("");
                }}
                className="rounded-2xl border border-gold/25 bg-black/40 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h2 className="font-display text-xl text-gold">Add New Menu Item</h2>
                  <button
                    type="button"
                    onClick={resetMenuToDefault}
                    className="flex items-center gap-1.5 rounded-lg border border-ivory/20 px-3 py-1.5 text-xs text-ivory/60 hover:border-gold/50 hover:text-gold"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Default Menu
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-4">
                  <select
                    value={selectedCat}
                    onChange={(e) => setSelectedCat(e.target.value)}
                    className="rounded-xl border border-gold/25 bg-onyx px-3 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Dish name"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="rounded-xl border border-gold/25 bg-onyx px-3 py-2.5 text-xs text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Price (e.g. ₹299)"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="rounded-xl border border-gold/25 bg-onyx px-3 py-2.5 text-xs text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                  />
                  <button type="submit" className="btn-gold justify-center text-xs py-2.5">
                    <Plus className="h-4 w-4" />
                    Add Dish
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Short description (optional)"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="mt-3 w-full rounded-xl border border-gold/25 bg-onyx px-3 py-2.5 text-xs text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                />
              </form>

              {/* Category Items */}
              <div className="space-y-3">
                {(menuData[selectedCat] || []).map((item, idx) => (
                  <div
                    key={`${item.name}-${idx}`}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/15 bg-black/40 p-4"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-ivory text-sm">{item.name}</div>
                      {item.desc && <div className="text-xs text-ivory/50 truncate">{item.desc}</div>}
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item.price}
                        onChange={(e) => updateMenuItem(selectedCat, idx, { price: e.target.value })}
                        className="w-24 rounded-lg border border-gold/25 bg-onyx px-2.5 py-1.5 text-xs text-gold text-right focus:border-gold focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => deleteMenuItem(selectedCat, idx)}
                        className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-950/40"
                        title="Remove dish"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </PageTransition>
  );
}
