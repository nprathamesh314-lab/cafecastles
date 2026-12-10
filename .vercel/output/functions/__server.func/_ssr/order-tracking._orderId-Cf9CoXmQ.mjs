import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageTransition } from "./PageTransition-BbNSGeUr.mjs";
import { L as Clock, N as Flame, W as ChefHat, Y as Bike, Z as ArrowLeft, b as PackageCheck, l as Sparkles, r as UtensilsCrossed, v as Phone, z as CircleCheckBig } from "../_libs/lucide-react.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ParticleField } from "./ParticleField-CZoH9Bis.mjs";
import { t as SectionHeading } from "./SectionHeading-DRN4WWi4.mjs";
import { n as orderStore } from "./cartStore-BU4em9pj.mjs";
import { t as Route } from "./order-tracking._orderId-1lSLrV16.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/order-tracking._orderId-Cf9CoXmQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STAGES = [
	{
		key: "received",
		label: "Order Received",
		desc: "Sent to Classy Castle Kitchen",
		icon: CircleCheckBig
	},
	{
		key: "preparing",
		label: "Chef Preparing",
		desc: "Fresh ingredients selected by Chef",
		icon: ChefHat
	},
	{
		key: "cooking",
		label: "Cooking on Flames",
		desc: "Wok & Tandoori cooking in progress",
		icon: Flame
	},
	{
		key: "packed",
		label: "Packed & Sealed",
		desc: "Eco-friendly thermal food packing",
		icon: PackageCheck
	},
	{
		key: "out_for_delivery",
		label: "Out For Delivery",
		desc: "Delivery executive on the way",
		icon: Bike
	},
	{
		key: "delivered",
		label: "Delivered",
		desc: "Bon Appétit! Enjoy your royal meal",
		icon: UtensilsCrossed
	}
];
function OrderTrackingPage() {
	const { orderId } = Route.useParams();
	const [order, setOrder] = (0, import_react.useState)(void 0);
	const [currentStageIndex, setCurrentStageIndex] = (0, import_react.useState)(1);
	(0, import_react.useEffect)(() => {
		const fetched = orderStore.getOrderById(orderId);
		setOrder(fetched);
		const timer1 = setTimeout(() => setCurrentStageIndex(2), 5e3);
		const timer2 = setTimeout(() => setCurrentStageIndex(3), 12e3);
		const timer3 = setTimeout(() => setCurrentStageIndex(4), 2e4);
		return () => {
			clearTimeout(timer1);
			clearTimeout(timer2);
			clearTimeout(timer3);
		};
	}, [orderId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative min-h-screen pb-40 pt-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticleField, { count: 30 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-5xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/order",
						className: "inline-flex items-center gap-2 text-xs text-gold hover:underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back to Online Menu"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-mono text-gold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }),
							" Order ID: #",
							orderId
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Live Order Status",
					title: "Tracking Your Feast",
					subtitle: "Watch your meal progression in real-time as our chefs craft your dish."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 glass-panel rounded-3xl p-8 text-center relative overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold-soft via-gold to-gold-deep animate-pulse-glow",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-10 w-10 text-onyx" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "mt-4 font-display text-3xl text-ivory",
							children: ["Estimated Time: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gold-shine",
								children: "25 Mins"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-ivory/60",
							children: currentStageIndex < 4 ? "Chef is actively preparing your order." : "Your delivery driver is on the way!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 inline-flex items-center gap-2 rounded-xl border border-gold/20 bg-onyx/50 px-4 py-2 text-xs text-gold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Status:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold uppercase tracking-wider",
								children: STAGES[currentStageIndex].label
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 glass-panel rounded-3xl p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-6",
						children: "Order Timeline"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative space-y-8 before:absolute before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gold/20",
						children: STAGES.map((stage, idx) => {
							const isPassed = idx <= currentStageIndex;
							const isCurrent = idx === currentStageIndex;
							const Icon = stage.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex items-start gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all " + (isCurrent ? "bg-gold text-onyx border-gold shadow-[0_0_20px_var(--gold)] scale-110" : isPassed ? "bg-gold/20 border-gold text-gold" : "bg-onyx/80 border-ivory/20 text-ivory/30"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
										className: "text-sm font-semibold transition " + (isPassed ? "text-ivory" : "text-ivory/40"),
										children: stage.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-ivory/50 mt-0.5",
										children: stage.desc
									})]
								})]
							}, stage.key);
						})
					})]
				}),
				order && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 glass-panel rounded-3xl p-8 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-semibold uppercase tracking-[0.2em] text-gold border-b border-gold/15 pb-3",
							children: "Order Summary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: order.items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-xs text-ivory/80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									it.quantity,
									"x ",
									it.name
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-gold",
									children: it.priceStr
								})]
							}, it.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-4 border-t border-gold/15 flex justify-between text-sm font-bold text-ivory",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Grand Total Paid (",
								order.paymentMethod.toUpperCase(),
								")"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-gold-shine",
								children: ["₹", order.grandTotal]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-4 flex flex-col sm:flex-row gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "tel:+917377877873",
								className: "btn-gold flex-1 flex items-center justify-center gap-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " Call Kitchen Hotline"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/order",
								className: "btn-ghost-gold flex-1 text-center text-xs",
								children: "Place Another Order"
							})]
						})
					]
				})
			]
		})]
	}) });
}
//#endregion
export { OrderTrackingPage as component };
