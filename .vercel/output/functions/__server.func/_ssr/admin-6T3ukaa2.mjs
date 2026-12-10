import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CYnEYIj8.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageTransition } from "./PageTransition-BbNSGeUr.mjs";
import { a as resetMenuToDefault, c as useMenuData, l as useOrderConfig, n as addMenuItem, o as updateMenuItem, r as deleteMenuItem, s as updateOrderConfig } from "./menuStore-CtU2MWTE.mjs";
import { D as LogOut, J as BookOpen, _ as Plus, f as ShieldCheck, h as RefreshCw, m as RotateCcw, o as Trash2, q as Calendar, r as UtensilsCrossed } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-6T3ukaa2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ADMIN_PASSCODE = "castle2026";
var SESSION_KEY = "cc_admin_authed";
var ORDER_STATUSES = [
	"Preparing",
	"Ready",
	"Delivered",
	"Cancelled"
];
var RESERVATION_STATUSES = [
	"Confirmed",
	"Seated",
	"Completed",
	"Cancelled"
];
function AdminDashboard() {
	const [authed, setAuthed] = (0, import_react.useState)(false);
	const [passcode, setPasscode] = (0, import_react.useState)("");
	const [authError, setAuthError] = (0, import_react.useState)("");
	const [tab, setTab] = (0, import_react.useState)("orders");
	const menuData = useMenuData();
	const orderConfig = useOrderConfig();
	const categories = Object.keys(menuData);
	const [selectedCat, setSelectedCat] = (0, import_react.useState)(categories[0] || "");
	const [newName, setNewName] = (0, import_react.useState)("");
	const [newPrice, setNewPrice] = (0, import_react.useState)("");
	const [newDesc, setNewDesc] = (0, import_react.useState)("");
	const [orders, setOrders] = (0, import_react.useState)([]);
	const [reservations, setReservations] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY) === "1") setAuthed(true);
	}, []);
	const fetchData = (0, import_react.useCallback)(async () => {
		setLoading(true);
		setErrorMsg("");
		try {
			const [ordersRes, resvRes] = await Promise.all([supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(50), supabase.from("reservations").select("*").order("created_at", { ascending: false }).limit(50)]);
			if (ordersRes.error && resvRes.error) setErrorMsg("Could not load data from Supabase. Check table permissions or connection.");
			setOrders(ordersRes.data || []);
			setReservations(resvRes.data || []);
		} catch {
			setErrorMsg("Failed to connect to Supabase.");
		} finally {
			setLoading(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (authed) fetchData();
	}, [authed, fetchData]);
	const handleLogin = (e) => {
		e.preventDefault();
		if (passcode === ADMIN_PASSCODE) {
			sessionStorage.setItem(SESSION_KEY, "1");
			setAuthed(true);
			setAuthError("");
		} else setAuthError("Invalid staff passcode.");
	};
	const handleLogout = () => {
		sessionStorage.removeItem(SESSION_KEY);
		setAuthed(false);
		setPasscode("");
	};
	const updateOrderStatus = async (id, status) => {
		setOrders((prev) => prev.map((o) => o.id === id ? {
			...o,
			status
		} : o));
		await supabase.from("orders").update({ status }).eq("id", id);
	};
	const updateReservationStatus = async (id, status) => {
		setReservations((prev) => prev.map((r) => r.id === id ? {
			...r,
			status
		} : r));
		await supabase.from("reservations").update({ status }).eq("id", id);
	};
	if (!authed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex min-h-screen items-center justify-center bg-onyx px-6 pb-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleLogin,
			className: "w-full max-w-sm rounded-3xl border border-gold/25 bg-black/50 p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
					className: "mx-auto mb-4 h-10 w-10 text-gold",
					strokeWidth: 1.5
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl text-ivory",
					children: "Staff Portal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-ivory/50",
					children: "Enter staff passcode to manage orders & tables"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "password",
					value: passcode,
					onChange: (e) => setPasscode(e.target.value),
					placeholder: "Passcode",
					className: "mt-6 w-full rounded-xl border border-gold/25 bg-onyx px-4 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
				}),
				authError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-red-400",
					children: authError
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "btn-gold mt-5 w-full justify-center",
					children: "Unlock Dashboard"
				})
			]
		})
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen bg-onyx px-6 pt-12 pb-32 text-ivory",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-4 border-b border-gold/20 pb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: "Classy Castle"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-4xl text-gold-shine",
						children: "Staff Dashboard"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: fetchData,
							disabled: loading,
							className: "btn-ghost-gold flex items-center gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${loading ? "animate-spin" : ""}` }), "Refresh"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleLogout,
							className: "rounded-full border border-ivory/20 px-4 py-2 text-xs text-ivory/70 hover:border-gold/50 hover:text-gold flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), "Lock"]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTab("orders"),
							className: `flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-widest transition ${tab === "orders" ? "bg-gold text-onyx font-semibold" : "border border-gold/25 text-ivory/70 hover:text-gold"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, { className: "h-4 w-4" }),
								"Orders (",
								orders.length,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTab("reservations"),
							className: `flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-widest transition ${tab === "reservations" ? "bg-gold text-onyx font-semibold" : "border border-gold/25 text-ivory/70 hover:text-gold"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-4 w-4" }),
								"Reservations (",
								reservations.length,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTab("menu"),
							className: `flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-widest transition ${tab === "menu" ? "bg-gold text-onyx font-semibold" : "border border-gold/25 text-ivory/70 hover:text-gold"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-4 w-4" }), "Menu Manager"]
						})
					]
				}),
				errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 rounded-2xl border border-red-500/30 bg-red-950/30 p-4 text-xs text-red-200",
					children: errorMsg
				}),
				tab === "orders" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-4 md:grid-cols-2",
					children: orders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-ivory/50",
						children: "No orders found."
					}) : orders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-gold/20 bg-black/40 p-5 flex flex-col justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-mono text-gold",
									children: ["#", String(order.id).slice(0, 8)]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full border border-gold/30 px-2.5 py-0.5 text-[11px] text-gold",
									children: order.status || "Pending"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 font-medium text-ivory",
								children: [
									order.customer_name || "Guest",
									" ",
									order.customer_phone ? `· ${order.customer_phone}` : ""
								]
							}),
							Array.isArray(order.items) && order.items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-1 text-xs text-ivory/60",
								children: order.items.map((it, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									it.quantity ?? it.qty ?? 1,
									"× ",
									it.name
								] }, idx))
							}),
							order.total_amount !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 text-sm font-display text-gold",
								children: ["₹", order.total_amount]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2 pt-2 border-t border-gold/10",
							children: ORDER_STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => updateOrderStatus(order.id, s),
								className: `rounded-lg px-2.5 py-1 text-[11px] transition ${order.status === s ? "bg-gold text-onyx font-medium" : "border border-gold/20 text-ivory/60 hover:border-gold/50 hover:text-ivory"}`,
								children: s
							}, s))
						})]
					}, order.id))
				}) : tab === "reservations" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-4 md:grid-cols-2",
					children: reservations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-ivory/50",
						children: "No reservations found."
					}) : reservations.map((res) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-gold/20 bg-black/40 p-5 flex flex-col justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-ivory",
									children: res.name || "Guest"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full border border-gold/30 px-2.5 py-0.5 text-[11px] text-gold",
									children: res.status || "Pending"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 text-xs text-ivory/60",
								children: [
									res.guests ? `${res.guests} guests` : "",
									" · ",
									res.booking_date || "",
									" ",
									res.booking_time || ""
								]
							}),
							res.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-xs text-ivory/50",
								children: res.phone
							}),
							res.occasion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 text-xs text-gold/80",
								children: ["Occasion: ", res.occasion]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2 pt-2 border-t border-gold/10",
							children: RESERVATION_STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => updateReservationStatus(res.id, s),
								className: `rounded-lg px-2.5 py-1 text-[11px] transition ${res.status === s ? "bg-gold text-onyx font-medium" : "border border-gold/20 text-ivory/60 hover:border-gold/50 hover:text-ivory"}`,
								children: s
							}, s))
						})]
					}, res.id))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-gold/25 bg-black/40 p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl text-gold mb-4",
									children: "Order Page Content"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Greeting (e.g. GOOD EVENING)",
											value: orderConfig.greeting,
											onChange: (e) => updateOrderConfig({ greeting: e.target.value }),
											className: "rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Headline",
											value: orderConfig.headline,
											onChange: (e) => updateOrderConfig({ headline: e.target.value }),
											className: "rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Delivery Location",
											value: orderConfig.deliveryLocation,
											onChange: (e) => updateOrderConfig({ deliveryLocation: e.target.value }),
											className: "rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Delivery Time",
											value: orderConfig.deliveryTime,
											onChange: (e) => updateOrderConfig({ deliveryTime: e.target.value }),
											className: "rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Chef Pick Name",
											value: orderConfig.chefPickName,
											onChange: (e) => updateOrderConfig({ chefPickName: e.target.value }),
											className: "rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Chef Pick Price",
											value: orderConfig.chefPickPrice,
											onChange: (e) => updateOrderConfig({ chefPickPrice: e.target.value }),
											className: "rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-gold focus:border-gold focus:outline-none"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 grid gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "Chef Pick Description",
										value: orderConfig.chefPickDesc,
										onChange: (e) => updateOrderConfig({ chefPickDesc: e.target.value }),
										className: "rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "Promo Banner Text",
										value: orderConfig.promoText,
										onChange: (e) => updateOrderConfig({ promoText: e.target.value }),
										className: "rounded-xl border border-gold/25 bg-onyx px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mt-3 inline-flex items-center gap-2 text-xs text-ivory/80 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: orderConfig.isOpen,
										onChange: (e) => updateOrderConfig({ isOpen: e.target.checked }),
										className: "accent-gold"
									}), "Restaurant Open Now"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								if (!newName.trim() || !newPrice.trim() || !selectedCat) return;
								const priceStr = newPrice.startsWith("₹") ? newPrice : `₹${newPrice}`;
								addMenuItem(selectedCat, {
									name: newName.trim(),
									price: priceStr,
									category: selectedCat,
									desc: newDesc.trim() || "Chef's special preparation"
								});
								setNewName("");
								setNewPrice("");
								setNewDesc("");
							},
							className: "rounded-2xl border border-gold/25 bg-black/40 p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl text-gold",
										children: "Add New Menu Item"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: resetMenuToDefault,
										className: "flex items-center gap-1.5 rounded-lg border border-ivory/20 px-3 py-1.5 text-xs text-ivory/60 hover:border-gold/50 hover:text-gold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), "Reset Default Menu"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-3 sm:grid-cols-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: selectedCat,
											onChange: (e) => setSelectedCat(e.target.value),
											className: "rounded-xl border border-gold/25 bg-onyx px-3 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none",
											children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: c,
												children: c
											}, c))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Dish name",
											value: newName,
											onChange: (e) => setNewName(e.target.value),
											className: "rounded-xl border border-gold/25 bg-onyx px-3 py-2.5 text-xs text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Price (e.g. ₹299)",
											value: newPrice,
											onChange: (e) => setNewPrice(e.target.value),
											className: "rounded-xl border border-gold/25 bg-onyx px-3 py-2.5 text-xs text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											className: "btn-gold justify-center text-xs py-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), "Add Dish"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									placeholder: "Short description (optional)",
									value: newDesc,
									onChange: (e) => setNewDesc(e.target.value),
									className: "mt-3 w-full rounded-xl border border-gold/25 bg-onyx px-3 py-2.5 text-xs text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: (menuData[selectedCat] || []).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/15 bg-black/40 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-medium text-ivory text-sm",
										children: item.name
									}), item.desc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-ivory/50 truncate",
										children: item.desc
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: item.price,
										onChange: (e) => updateMenuItem(selectedCat, idx, { price: e.target.value }),
										className: "w-24 rounded-lg border border-gold/25 bg-onyx px-2.5 py-1.5 text-xs text-gold text-right focus:border-gold focus:outline-none"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => deleteMenuItem(selectedCat, idx),
										className: "rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-950/40",
										title: "Remove dish",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									})]
								})]
							}, `${item.name}-${idx}`))
						})
					]
				})
			]
		})
	}) });
}
//#endregion
export { AdminDashboard as component };
