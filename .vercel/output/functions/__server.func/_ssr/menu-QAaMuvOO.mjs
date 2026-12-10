import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { r as motion } from "../_libs/framer-motion.mjs";
import { t as PageTransition } from "./PageTransition-BbNSGeUr.mjs";
import { c as useMenuData, i as getDishImage } from "./menuStore-CtU2MWTE.mjs";
import { L as Clock, M as Heart, N as Flame, W as ChefHat, _ as Plus, f as ShieldCheck, k as Leaf, p as Search, t as X, x as Minus } from "../_libs/lucide-react.mjs";
import { t as thali_punjabi_default } from "./thali-punjabi-CVAEJ0xV.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as useCart } from "./cartStore-BU4em9pj.mjs";
import { t as thali_maharashtrian_default } from "./thali-maharashtrian-ZaIs9VbV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/menu-QAaMuvOO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function parsePrice(priceStr) {
	const num = parseInt(priceStr.replace(/[^0-9]/g, ""), 10);
	return isNaN(num) ? 150 : num;
}
function MenuPage() {
	const menuData = useMenuData();
	const categories = (0, import_react.useMemo)(() => Object.keys(menuData), [menuData]);
	const [activeCategory, setActiveCategory] = (0, import_react.useState)(categories[0] || "Snacks & Breakfast");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [favorites, setFavorites] = (0, import_react.useState)({});
	const { items, addItem, updateQuantity } = useCart();
	const [isMounted, setIsMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setIsMounted(true);
	}, []);
	const filteredDishes = (0, import_react.useMemo)(() => {
		if (!searchQuery.trim()) return menuData[activeCategory] || [];
		const q = searchQuery.toLowerCase();
		const results = [];
		Object.values(menuData).forEach((list) => {
			list.forEach((dish) => {
				if (dish.name.toLowerCase().includes(q) || dish.category.toLowerCase().includes(q) || dish.desc && dish.desc.toLowerCase().includes(q)) results.push(dish);
			});
		});
		return results;
	}, [
		activeCategory,
		searchQuery,
		menuData
	]);
	const toggleFavorite = (name) => {
		setFavorites((prev) => ({
			...prev,
			[name]: !prev[name]
		}));
	};
	const handleAddToCart = (dish) => {
		addItem({
			name: dish.name,
			priceNum: parsePrice(dish.price),
			priceStr: dish.price,
			category: dish.category || activeCategory,
			quantity: 1
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-[#FFF8ED] text-[#28170F] pb-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 pt-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.section, {
					initial: {
						opacity: 0,
						y: 16
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: { duration: .45 },
					className: "relative overflow-hidden rounded-3xl bg-[#321A0D] p-6 sm:p-10 md:p-12 text-white shadow-xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-8 md:grid-cols-12 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-7 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 rounded-full border border-[#D99018]/40 bg-[#D99018]/15 px-3.5 py-1 text-xs font-semibold text-[#F5C16C]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChefHat, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100% Pure Vegetarian Kitchen" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-[#FFF8ED]",
									children: "Classy Castle Menu"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "max-w-lg text-sm sm:text-base text-[#FFF8ED]/80",
									children: "Treat yourself to our exquisite pure-veg cuisine, crafted fresh with authentic spices and royal hospitality."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-4 pt-2 text-xs font-medium text-[#FFF8ED]/90",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "h-4 w-4 text-emerald-400" }), "100% Pure Veg"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-4 w-4 text-[#D99018]" }), "Freshly Prepared"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-[#D99018]" }), "Hygienic & Safe"]
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "md:col-span-5 flex justify-center md:justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative h-56 w-56 sm:h-72 sm:w-72 rounded-full overflow-hidden ring-4 ring-[#D99018]/60 shadow-2xl",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: thali_punjabi_default,
									alt: "Classy Castle Special Indian Thali",
									width: 320,
									height: 320,
									className: "h-full w-full object-cover"
								})
							})
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#D99018]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								placeholder: "Search for Misal Pav, Dosa, Pizza...",
								className: "w-full rounded-full border border-[#F0DDBE] bg-[#FFFCF6] pl-11 pr-10 py-3.5 text-sm text-[#28170F] placeholder:text-[#28170F]/45 focus:border-[#D99018] focus:outline-none shadow-sm"
							}),
							searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSearchQuery(""),
								"aria-label": "Clear search",
								className: "absolute right-3.5 top-1/2 -translate-y-1/2 text-[#28170F]/50 hover:text-[#321A0D]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3 text-xs text-[#28170F]/80 font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 rounded-full border border-[#F0DDBE] bg-[#FFFCF6] px-3.5 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5 text-[#D99018]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#321A0D]",
								children: "Snacks:"
							}), " 8 AM – 1 PM & 4 PM – 9 PM"] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 rounded-full border border-[#F0DDBE] bg-[#FFFCF6] px-3.5 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5 text-[#D99018]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#321A0D]",
								children: "Dining:"
							}), " 11 AM – 11:30 PM"] })]
						})]
					})]
				}),
				!searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl sm:text-3xl font-bold text-[#321A0D] mb-4",
						children: "Explore Categories"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-3.5 overflow-x-auto pb-3 no-scrollbar",
						children: categories.map((cat) => {
							const firstDish = menuData[cat]?.[0];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveCategory(cat),
								className: `group shrink-0 w-36 rounded-2xl border p-2.5 text-center transition-all duration-300 ${activeCategory === cat ? "border-[#D99018] bg-[#D99018] text-white shadow-md" : "border-[#F0DDBE] bg-[#FFFCF6] text-[#28170F] hover:border-[#D99018]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-20 w-full overflow-hidden rounded-xl bg-[#FFF8ED]",
									children: firstDish && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: getDishImage(firstDish),
										alt: cat,
										width: 140,
										height: 80,
										loading: "lazy",
										className: "h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 text-xs font-bold leading-tight line-clamp-2",
									children: cat
								})]
							}, cat);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-between mb-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl sm:text-3xl font-bold text-[#321A0D]",
							children: searchQuery ? `Search Results (${filteredDishes.length})` : activeCategory
						})
					}), filteredDishes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] p-10 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-[#28170F]/70",
							children: [
								"No dishes found matching \"",
								searchQuery,
								"\"."
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSearchQuery(""),
							className: "mt-3 rounded-full bg-[#D99018] px-5 py-2 text-xs font-bold text-white",
							children: "Clear Search"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
						children: filteredDishes.map((dish, i) => {
							const inCart = items.find((it) => it.name === dish.name);
							const qty = inCart ? inCart.quantity : 0;
							const isFav = !!favorites[dish.name];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
								initial: {
									opacity: 0,
									y: 14
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: { once: true },
								transition: {
									duration: .35,
									delay: Math.min(i * .03, .25)
								},
								className: "group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative h-48 w-full overflow-hidden bg-[#FFF8ED]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: getDishImage(dish),
											alt: dish.name,
											width: 400,
											height: 300,
											loading: "lazy",
											className: "h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
										}),
										dish.tag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute top-3 left-3 rounded-full bg-[#D99018] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow",
											children: dish.tag
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => toggleFavorite(dish.name),
											"aria-label": `Favorite ${dish.name}`,
											className: "absolute top-3 right-3 rounded-full bg-white/90 p-2 text-[#321A0D] shadow hover:scale-110 transition",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-4 w-4 ${isFav ? "fill-red-500 text-red-500" : ""}` })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm border border-emerald-600",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-emerald-600" })
												}), "Pure Veg"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 text-[11px] text-[#28170F]/60",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3 text-[#D99018]" }), "15–20 min"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 font-display text-xl font-bold text-[#28170F]",
											children: dish.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1.5 text-xs leading-relaxed text-[#28170F]/70 line-clamp-2",
											children: dish.desc || "Freshly prepared 100% pure veg delicacy."
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-t border-[#F0DDBE] bg-[#FFF8ED]/70 px-5 py-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display text-xl font-extrabold text-[#321A0D]",
										children: dish.price
									}), isMounted && qty > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 rounded-full bg-[#D99018] px-3 py-1.5 text-xs font-bold text-white shadow-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => updateQuantity(inCart.id, -1),
												"aria-label": "Decrease quantity",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-3.5 w-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "min-w-[16px] text-center",
												children: qty
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => updateQuantity(inCart.id, 1),
												"aria-label": "Increase quantity",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" })
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleAddToCart(dish),
										className: "flex items-center gap-1.5 rounded-full bg-[#D99018] hover:bg-[#b87710] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), "Add to Cart"]
									})]
								})]
							}, `${dish.name}-${i}`);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mt-14 overflow-hidden rounded-3xl border border-[#F0DDBE] bg-gradient-to-r from-[#FFFCF6] via-[#FFF8ED] to-[#F7E6C8] p-6 sm:p-10 shadow-md",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-8 md:grid-cols-12 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-7 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D99018]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChefHat, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Chef's Recommendation" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl sm:text-4xl font-bold text-[#321A0D]",
									children: "Chef's Special Thali"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "max-w-lg text-sm text-[#28170F]/75 leading-relaxed",
									children: "A complete, indulgent pure-veg meal with authentic flavours — crafted fresh for lunch and dinner."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/order",
										className: "inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition",
										children: "Explore Thalis"
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "md:col-span-5 flex justify-center md:justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-48 w-48 sm:h-56 sm:w-56 rounded-full overflow-hidden ring-4 ring-[#D99018]/50 shadow-xl",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: thali_maharashtrian_default,
									alt: "Chef's Special Thali",
									width: 240,
									height: 240,
									loading: "lazy",
									className: "h-full w-full object-cover"
								})
							})
						})]
					})
				})
			]
		})
	}) });
}
//#endregion
export { MenuPage as component };
