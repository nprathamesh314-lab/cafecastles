import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { i as AnimatePresence, r as motion } from "../_libs/framer-motion.mjs";
import { t as PageTransition } from "./PageTransition-BbNSGeUr.mjs";
import { c as useMenuData, i as getDishImage, l as useOrderConfig, t as FULL_MENU } from "./menuStore-CtU2MWTE.mjs";
import { G as Check, H as ChevronLeft, I as CreditCard, L as Clock, M as Heart, N as Flame, O as Lock, R as CircleCheck, T as MapPin, V as ChevronRight, _ as Plus, a as Truck, c as Star, d as ShoppingBag, g as QrCode, l as Sparkles, n as Utensils, p as Search, s as Tag, t as X, u as SlidersHorizontal, x as Minus } from "../_libs/lucide-react.mjs";
import { t as thali_punjabi_default } from "./thali-punjabi-CVAEJ0xV.mjs";
import { t as thali_south_indian_default } from "./thali-south-indian-DSZbYlNc.mjs";
import { g as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ParticleField } from "./ParticleField-CZoH9Bis.mjs";
import { n as orderStore, r as useCart, t as cartStore } from "./cartStore-BU4em9pj.mjs";
import { t as thali_maharashtrian_default } from "./thali-maharashtrian-ZaIs9VbV.mjs";
import { t as confetti_module_default } from "../_libs/canvas-confetti.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/order-DvxqNox1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CheckoutModal({ isOpen, onClose, couponCode, discountAmount, deliveryFee, gstAmount, grandTotal, onOrderSuccess }) {
	const { items, subtotal, clearCart } = useCart();
	const [fulfillment, setFulfillment] = (0, import_react.useState)("delivery");
	const [paymentMethod, setPaymentMethod] = (0, import_react.useState)("upi");
	const [isProcessing, setIsProcessing] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [address, setAddress] = (0, import_react.useState)("");
	const [landmark, setLandmark] = (0, import_react.useState)("");
	const [instructions, setInstructions] = (0, import_react.useState)("");
	const [pickupTime, setPickupTime] = (0, import_react.useState)("20 Minutes");
	const [tableNo, setTableNo] = (0, import_react.useState)("T04");
	const [guests, setGuests] = (0, import_react.useState)("2 Guests");
	if (!isOpen) return null;
	const handleSubmitOrder = async (e) => {
		e.preventDefault();
		if (!name || !phone) return;
		setIsProcessing(true);
		await new Promise((resolve) => setTimeout(resolve, 1500));
		const orderId = "CC-" + Math.floor(1e5 + Math.random() * 9e5);
		const newOrder = {
			id: orderId,
			items,
			fulfillment,
			customer: {
				name,
				phone,
				email,
				address: fulfillment === "delivery" ? address : void 0,
				landmark: fulfillment === "delivery" ? landmark : void 0,
				instructions: fulfillment === "delivery" ? instructions : void 0,
				pickupTime: fulfillment === "takeaway" ? pickupTime : void 0,
				tableNo: fulfillment === "dinein" ? tableNo : void 0,
				guests: fulfillment === "dinein" ? guests : void 0
			},
			paymentMethod,
			subtotal,
			discount: discountAmount,
			deliveryFee: fulfillment === "delivery" ? deliveryFee : 0,
			gst: gstAmount,
			grandTotal: fulfillment === "delivery" ? grandTotal : grandTotal - deliveryFee,
			couponCode: couponCode || void 0,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			status: "received"
		};
		orderStore.saveOrder(newOrder);
		fetch("https://formsubmit.co/ajax/nprathamesh519@gmail.com", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json"
			},
			body: JSON.stringify({
				_subject: `🏰 NEW FOOD ORDER #${orderId} - ${fulfillment.toUpperCase()}`,
				_template: "table",
				"Order ID": orderId,
				"Fulfillment Mode": fulfillment.toUpperCase(),
				"Customer Name": name,
				"Customer Phone": phone,
				"Customer Email": email || "N/A",
				"Delivery Address": fulfillment === "delivery" ? address : "N/A",
				Landmark: fulfillment === "delivery" ? landmark || "N/A" : "N/A",
				"Pickup Time": fulfillment === "takeaway" ? pickupTime : "N/A",
				"Table No": fulfillment === "dinein" ? tableNo : "N/A",
				"Payment Method": paymentMethod.toUpperCase(),
				"Item Count": items.length,
				"Grand Total": `₹${newOrder.grandTotal}`,
				"Ordered Items": items.map((i) => `${i.quantity}x ${i.name} (${i.priceStr})`).join(", ")
			})
		}).catch((err) => console.warn("Email dispatch notification:", err));
		const itemListText = items.map((i) => `• ${i.quantity}x ${i.name} (${i.priceStr})`).join("\n");
		const waText = `🏰 *NEW FOOD ORDER - CLASSY CASTLE*\n*Order ID:* #${orderId}\n*Mode:* ${fulfillment.toUpperCase()}\n\n👤 *Customer Details:*\nName: ${name}\nPhone: ${phone}\n` + (email ? `Email: ${email}\n` : "") + (fulfillment === "delivery" ? `Address: ${address}\n` + (landmark ? `Landmark: ${landmark}\n` : "") : "") + (fulfillment === "takeaway" ? `Pickup Time: ${pickupTime}\n` : "") + (fulfillment === "dinein" ? `Table: ${tableNo} (${guests})\n` : "") + `\n🍛 *Items Ordered:*\n${itemListText}\n\n💰 *Grand Total:* ₹${newOrder.grandTotal} (${paymentMethod.toUpperCase()})`;
		const waUrl = `https://wa.me/?text=${encodeURIComponent(waText)}`;
		window.open(waUrl, "_blank");
		cartStore.clearCart();
		setIsProcessing(false);
		confetti_module_default({
			particleCount: 200,
			spread: 100,
			origin: { y: .4 },
			colors: [
				"#D4AF37",
				"#F0D78C",
				"#FFFFFF"
			]
		});
		onOrderSuccess(orderId);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				scale: .95,
				y: 20
			},
			animate: {
				opacity: 1,
				scale: 1,
				y: 0
			},
			exit: {
				opacity: 0,
				scale: .95,
				y: 20
			},
			className: "relative w-full max-w-2xl glass-panel rounded-3xl p-6 md:p-8 my-8 max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-gold/20 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "eyebrow flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-gold" }), "Classy Castle Checkout"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl text-ivory mt-0.5",
					children: "Complete Your Order"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "rounded-full p-2 text-ivory/60 hover:bg-gold/10 hover:text-gold transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmitOrder,
				className: "mt-6 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[10px] uppercase tracking-[0.2em] text-gold font-semibold",
						children: "Select Order Mode"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 grid grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setFulfillment("delivery"),
								className: "flex flex-col items-center justify-center p-3 rounded-2xl border transition text-xs font-medium gap-1.5 " + (fulfillment === "delivery" ? "bg-gold text-onyx border-gold shadow-[0_4px_20px_-4px_var(--gold)]" : "bg-onyx/50 border-gold/25 text-ivory/70 hover:border-gold/50"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🛵 Delivery" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setFulfillment("takeaway"),
								className: "flex flex-col items-center justify-center p-3 rounded-2xl border transition text-xs font-medium gap-1.5 " + (fulfillment === "takeaway" ? "bg-gold text-onyx border-gold shadow-[0_4px_20px_-4px_var(--gold)]" : "bg-onyx/50 border-gold/25 text-ivory/70 hover:border-gold/50"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🥡 Takeaway" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setFulfillment("dinein"),
								className: "flex flex-col items-center justify-center p-3 rounded-2xl border transition text-xs font-medium gap-1.5 " + (fulfillment === "dinein" ? "bg-gold text-onyx border-gold shadow-[0_4px_20px_-4px_var(--gold)]" : "bg-onyx/50 border-gold/25 text-ivory/70 hover:border-gold/50"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Utensils, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🍽️ Dine-In" })]
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] uppercase tracking-[0.2em] text-ivory/60",
									children: "Full Name *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									type: "text",
									placeholder: "e.g. Rahul Sharma",
									value: name,
									onChange: (e) => setName(e.target.value),
									className: "mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] uppercase tracking-[0.2em] text-ivory/60",
									children: "Phone Number *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									type: "tel",
									placeholder: "e.g. +91 98765 43210",
									value: phone,
									onChange: (e) => setPhone(e.target.value),
									className: "mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
								})] })]
							}),
							fulfillment === "delivery" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] uppercase tracking-[0.2em] text-ivory/60",
									children: "Delivery Address *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									required: true,
									rows: 2,
									placeholder: "House/Flat No., Building, Street Name, Kharadi, Pune",
									value: address,
									onChange: (e) => setAddress(e.target.value),
									className: "mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] uppercase tracking-[0.2em] text-ivory/60",
										children: "Landmark"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "e.g. Near Riverdale Suites",
										value: landmark,
										onChange: (e) => setLandmark(e.target.value),
										className: "mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] uppercase tracking-[0.2em] text-ivory/60",
										children: "Instructions"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "e.g. Leave with security / Ring bell",
										value: instructions,
										onChange: (e) => setInstructions(e.target.value),
										className: "mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
									})] })]
								})]
							}),
							fulfillment === "takeaway" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[10px] uppercase tracking-[0.2em] text-ivory/60",
								children: "Preferred Pickup Time"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: pickupTime,
								onChange: (e) => setPickupTime(e.target.value),
								className: "mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "15 Minutes (Ready Fast)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "20 Minutes (Standard)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "30 Minutes" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "45 Minutes" })
								]
							})] }),
							fulfillment === "dinein" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] uppercase tracking-[0.2em] text-ivory/60",
									children: "Table Number"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									placeholder: "e.g. T04 or Grand Hall",
									value: tableNo,
									onChange: (e) => setTableNo(e.target.value),
									className: "mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] uppercase tracking-[0.2em] text-ivory/60",
									children: "Guests"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: guests,
									onChange: (e) => setGuests(e.target.value),
									className: "mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "1 Guest" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "2 Guests" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "4 Guests" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "6 Guests" })
									]
								})] })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[10px] uppercase tracking-[0.2em] text-gold font-semibold",
						children: "Payment Option"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center justify-between p-3 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer hover:border-gold/50 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "radio",
											name: "payment",
											checked: paymentMethod === "upi",
											onChange: () => setPaymentMethod("upi"),
											className: "accent-gold"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "h-5 w-5 text-gold" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-medium text-ivory",
											children: "UPI / Google Pay / PhonePe / Paytm"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-ivory/50",
											children: "Instant 0% extra fee checkout"
										})] })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-gold border border-gold/30 px-2 py-0.5 rounded-full",
									children: "Recommended"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "flex items-center justify-between p-3 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer hover:border-gold/50 transition",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "radio",
											name: "payment",
											checked: paymentMethod === "card",
											onChange: () => setPaymentMethod("card"),
											className: "accent-gold"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-5 w-5 text-gold" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-medium text-ivory",
											children: "Credit / Debit Card (Razorpay)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-ivory/50",
											children: "Visa, Mastercard, RuPay"
										})] })
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "flex items-center justify-between p-3 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer hover:border-gold/50 transition",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "radio",
											name: "payment",
											checked: paymentMethod === "cod",
											onChange: () => setPaymentMethod("cod"),
											className: "accent-gold"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-gold" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-medium text-ivory",
											children: fulfillment === "delivery" ? "Cash on Delivery" : "Pay at Counter / Table"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-ivory/50",
											children: "Pay when food arrives"
										})] })
									]
								})
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-gold/20 bg-onyx/60 p-4 space-y-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-ivory/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Subtotal (",
									items.length,
									" items)"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", subtotal] })]
							}),
							discountAmount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-emerald-400 font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Discount (",
									couponCode,
									")"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["-₹", discountAmount] })]
							}),
							fulfillment === "delivery" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-ivory/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Delivery Fee" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", deliveryFee] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-ivory/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GST (5%)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", gstAmount] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between pt-2 border-t border-gold/15 text-sm font-semibold text-ivory",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Grand Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-gold-shine",
									children: ["₹", fulfillment === "delivery" ? grandTotal : Math.max(0, grandTotal - deliveryFee)]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: isProcessing || !name || !phone || fulfillment === "delivery" && !address,
						className: "btn-gold w-full py-4 text-sm flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4" }), isProcessing ? "Processing Secure Payment..." : `Pay ₹${fulfillment === "delivery" ? grandTotal : Math.max(0, grandTotal - deliveryFee)} & Place Order`]
					})
				]
			})]
		})
	}) });
}
var THALI_PRODUCTS = [
	{
		id: "south-indian-thali",
		name: "South Indian Special Thali",
		subtitle: "Served on Fresh Banana Leaf",
		description: "Crispy golden Masala Dosa, fluffy steamed Idlis, aromatic Sambar, tangy Rasam, steamed rice, coconut & tomato chutneys, curd, papad, and warm Kesari Halwa.",
		price: 299,
		priceStr: "₹299",
		rating: "4.9",
		prepTime: "20–25 min",
		image: thali_south_indian_default,
		items: [
			"Masala Dosa",
			"2 Steamed Idlis",
			"Sambar & Rasam",
			"Steamed Rice",
			"Coconut & Tomato Chutney",
			"Curd & Papad",
			"Kesari Halwa"
		]
	},
	{
		id: "maharashtrian-thali",
		name: "Maharashtrian Special Veg Thali",
		subtitle: "Authentic Home-Style Feast",
		description: "Rich saffron Aamras, soft phulkas, spiced Batata Bhaji, Dal Tadka, steamed rice, fresh Koshimbir salad, green chutney, pickle, and crispy papad.",
		price: 329,
		priceStr: "₹329",
		rating: "4.9",
		prepTime: "20–25 min",
		image: thali_maharashtrian_default,
		items: [
			"Saffron Aamras",
			"2 Soft Chapatis",
			"Batata Bhaji",
			"Dal Tadka & Rice",
			"Koshimbir Salad",
			"Green Chutney & Pickle",
			"Roasted Papad"
		]
	},
	{
		id: "punjabi-thali",
		name: "Premium Punjabi Veg Thali",
		subtitle: "Royal North Indian Platter",
		description: "Creamy Paneer Butter Masala, slow-simmered Dal Makhani, Mix Veg, fragrant Jeera Rice, Garlic Butter Naan, tandoori roti, boondi raita, salad, and warm Gulab Jamun.",
		price: 369,
		priceStr: "₹369",
		rating: "4.9",
		prepTime: "25–30 min",
		image: thali_punjabi_default,
		items: [
			"Paneer Butter Masala",
			"Dal Makhani",
			"Mix Veg Sabzi",
			"Butter Naan & Roti",
			"Jeera Rice",
			"Boondi Raita & Salad",
			"Warm Gulab Jamun"
		]
	}
];
function ThaliCarousel3D() {
	const { addItem } = useCart();
	const [activeIndex, setActiveIndex] = (0, import_react.useState)(1);
	const [qty, setQty] = (0, import_react.useState)(1);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [addedToast, setAddedToast] = (0, import_react.useState)(false);
	const touchStartX = (0, import_react.useRef)(null);
	const next = (0, import_react.useCallback)(() => {
		setActiveIndex((prev) => (prev + 1) % THALI_PRODUCTS.length);
		setQty(1);
	}, []);
	const prev = (0, import_react.useCallback)(() => {
		setActiveIndex((prev) => (prev - 1 + THALI_PRODUCTS.length) % THALI_PRODUCTS.length);
		setQty(1);
	}, []);
	(0, import_react.useEffect)(() => {
		if (paused) return;
		const timer = setInterval(next, 4500);
		return () => clearInterval(timer);
	}, [paused, next]);
	const activeThali = THALI_PRODUCTS[activeIndex];
	const handleAddToCart = () => {
		addItem({
			name: activeThali.name,
			priceNum: activeThali.price,
			priceStr: activeThali.priceStr,
			category: "Thali",
			quantity: qty
		});
		setAddedToast(true);
		setTimeout(() => setAddedToast(false), 1800);
	};
	const getRelativePos = (index) => {
		const diff = (index - activeIndex + THALI_PRODUCTS.length) % THALI_PRODUCTS.length;
		if (diff === 0) return "center";
		if (diff === 1) return "right";
		return "left";
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Special Indian Thalis",
		className: "mt-10 rounded-3xl border border-amber-200/80 bg-gradient-to-b from-[#FFFDF9] via-[#FAF5EC] to-[#FFFDF9] p-6 sm:p-10 shadow-lg",
		onMouseEnter: () => setPaused(true),
		onMouseLeave: () => setPaused(false),
		onKeyDown: (e) => {
			if (e.key === "ArrowRight") next();
			if (e.key === "ArrowLeft") prev();
		},
		tabIndex: 0,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center max-w-2xl mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block rounded-full border border-amber-300 bg-amber-50 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-amber-800",
						children: "Our Special Thalis"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900",
						children: ["A Feast of Authentic ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "italic text-orange-600",
							children: "Indian Flavours"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-stone-600",
						children: "Discover delicious meals prepared fresh with love."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-8 lg:grid-cols-12 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 relative flex flex-col items-center justify-center",
					onTouchStart: (e) => {
						touchStartX.current = e.touches[0].clientX;
					},
					onTouchEnd: (e) => {
						if (touchStartX.current === null) return;
						const dx = e.changedTouches[0].clientX - touchStartX.current;
						if (dx > 40) prev();
						else if (dx < -40) next();
						touchStartX.current = null;
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-[300px] sm:h-[360px] w-full flex items-center justify-center overflow-visible",
						style: { perspective: "1200px" },
						children: [
							THALI_PRODUCTS.map((thali, idx) => {
								const pos = getRelativePos(idx);
								const isCenter = pos === "center";
								const translateX = pos === "center" ? 0 : pos === "left" ? -155 : 155;
								const scale = isCenter ? 1 : .68;
								const rotateY = pos === "center" ? 0 : pos === "left" ? 28 : -28;
								const zIndex = isCenter ? 20 : 10;
								const opacity = isCenter ? 1 : .72;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
									type: "button",
									onClick: () => {
										setActiveIndex(idx);
										setQty(1);
									},
									"aria-label": `Select ${thali.name}`,
									animate: {
										x: translateX,
										scale,
										rotateY,
										opacity
									},
									transition: {
										type: "spring",
										stiffness: 220,
										damping: 24
									},
									style: {
										zIndex,
										transformStyle: "preserve-3d"
									},
									className: "absolute focus:outline-none group",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `relative rounded-full overflow-hidden transition-shadow duration-500 ${isCenter ? "h-60 w-60 sm:h-72 sm:w-72 ring-4 ring-amber-400 shadow-[0_25px_60px_-15px_rgba(217,119,6,0.45)]" : "h-48 w-48 sm:h-56 sm:w-56 ring-2 ring-amber-200 shadow-lg hover:ring-amber-400"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: thali.image,
											alt: thali.name,
											width: 320,
											height: 320,
											loading: "lazy",
											className: "h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
										})
									})
								}, thali.id);
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: prev,
								"aria-label": "Previous Thali",
								className: "absolute left-1 sm:left-3 z-30 rounded-full bg-white/95 border border-amber-200 p-2.5 text-stone-800 shadow-md hover:bg-orange-500 hover:text-white hover:border-orange-500 transition",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: next,
								"aria-label": "Next Thali",
								className: "absolute right-1 sm:right-3 z-30 rounded-full bg-white/95 border border-amber-200 p-2.5 text-stone-800 shadow-md hover:bg-orange-500 hover:text-white hover:border-orange-500 transition",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-5 w-5" })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex items-center gap-2",
						children: THALI_PRODUCTS.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setActiveIndex(idx);
								setQty(1);
							},
							"aria-label": `Show ${t.name}`,
							className: `h-2.5 rounded-full transition-all duration-300 ${activeIndex === idx ? "w-8 bg-orange-500" : "w-2.5 bg-amber-300 hover:bg-amber-400"}`
						}, t.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 12
							},
							animate: {
								opacity: 1,
								y: 0
							},
							exit: {
								opacity: 0,
								y: -12
							},
							transition: { duration: .25 },
							className: "rounded-2xl border border-amber-200 bg-white p-6 shadow-md",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-flex h-4 w-4 items-center justify-center rounded-sm border border-emerald-600",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-emerald-600" })
										}), "100% Pure Veg"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 text-xs text-stone-600 font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-amber-700 font-bold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-amber-400 text-amber-500" }), activeThali.rating]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5 text-orange-500" }), activeThali.prepTime]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 font-display text-2xl sm:text-3xl font-extrabold text-stone-900",
									children: activeThali.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-semibold uppercase tracking-wider text-amber-700",
									children: activeThali.subtitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-stone-600",
									children: activeThali.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2",
										children: "Includes:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5",
										children: activeThali.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-full border border-amber-200 bg-amber-50/70 px-2.5 py-1 text-[11px] font-medium text-stone-700",
											children: item
										}, item))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-amber-100 pt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-stone-500 font-medium",
										children: "Price"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display text-3xl font-extrabold text-stone-900",
										children: activeThali.priceStr
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50/60 px-3 py-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setQty((q) => Math.max(1, q - 1)),
													"aria-label": "Decrease quantity",
													className: "text-stone-700 hover:text-orange-600 transition",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-4 w-4" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "min-w-[20px] text-center text-sm font-bold text-stone-900",
													children: qty
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setQty((q) => q + 1),
													"aria-label": "Increase quantity",
													className: "text-stone-700 hover:text-orange-600 transition",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleAddToCart,
											className: "flex items-center gap-2 rounded-full bg-orange-500 hover:bg-orange-600 active:scale-95 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition",
											children: addedToast ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), "Added!"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-4 w-4" }), "Add to Cart"] })
										})]
									})]
								})
							]
						}, activeThali.id)
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4 sm:grid-cols-3",
				children: THALI_PRODUCTS.map((t, idx) => {
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setActiveIndex(idx);
							setQty(1);
						},
						className: `flex items-center gap-3 rounded-2xl border p-3 text-left transition ${idx === activeIndex ? "border-orange-400 bg-white shadow-md" : "border-amber-200/70 bg-white/70 hover:bg-white hover:border-amber-300"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: t.image,
							alt: t.name,
							width: 56,
							height: 56,
							loading: "lazy",
							className: "h-14 w-14 rounded-full object-cover shrink-0 border border-amber-200"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "truncate font-display text-sm font-bold text-stone-900",
								children: t.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-0.5 flex items-center gap-2 text-xs text-stone-600",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-orange-600",
										children: t.priceStr
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3 w-3 fill-amber-400 text-amber-500" }), t.rating]
									})
								]
							})]
						})]
					}, t.id);
				})
			})
		]
	});
}
var CATEGORIES = Object.keys(FULL_MENU);
function OrderOnlinePage() {
	const navigate = useNavigate();
	const { items, totalCount, subtotal, addItem, updateQuantity, removeItem } = useCart();
	const [isMounted, setIsMounted] = (0, import_react.useState)(false);
	const menuData = useMenuData();
	const orderConfig = useOrderConfig();
	const [activeCategory, setActiveCategory] = (0, import_react.useState)(CATEGORIES[0]);
	(0, import_react.useEffect)(() => {
		setIsMounted(true);
	}, []);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [sortBy, setSortBy] = (0, import_react.useState)("default");
	const [favorites, setFavorites] = (0, import_react.useState)({});
	const [isCartOpen, setIsCartOpen] = (0, import_react.useState)(false);
	const [isCheckoutOpen, setIsCheckoutOpen] = (0, import_react.useState)(false);
	const [selectedDish, setSelectedDish] = (0, import_react.useState)(null);
	const [customization, setCustomization] = (0, import_react.useState)({
		extraCheese: false,
		extraButter: false,
		extraPaneer: false,
		spiceLevel: "Medium",
		notes: ""
	});
	const [couponInput, setCouponInput] = (0, import_react.useState)("");
	const [appliedCoupon, setAppliedCoupon] = (0, import_react.useState)(null);
	const [couponError, setCouponError] = (0, import_react.useState)(null);
	const deliveryFee = 40;
	const discountAmount = (0, import_react.useMemo)(() => {
		if (!appliedCoupon) return 0;
		if (appliedCoupon === "ROYAL100") return Math.min(subtotal, 100);
		if (appliedCoupon === "CLASSY10") return Math.round(subtotal * .1);
		if (appliedCoupon === "FIRSTORDER") return Math.round(subtotal * .15);
		return 0;
	}, [appliedCoupon, subtotal]);
	const discountedSubtotal = Math.max(0, subtotal - discountAmount);
	const gstAmount = Math.round(discountedSubtotal * .05);
	const grandTotal = discountedSubtotal + deliveryFee + gstAmount;
	const handleApplyCoupon = (e) => {
		e.preventDefault();
		setCouponError(null);
		const code = couponInput.trim().toUpperCase();
		if (code === "ROYAL100" || code === "CLASSY10" || code === "FIRSTORDER") {
			setAppliedCoupon(code);
			setCouponInput("");
		} else setCouponError("Invalid coupon code. Try ROYAL100, CLASSY10 or FIRSTORDER.");
	};
	const parsePrice = (priceStr) => {
		const num = parseInt(priceStr.replace(/[^0-9]/g, ""), 10);
		return isNaN(num) ? 150 : num;
	};
	const handleAddToCart = (dish) => {
		addItem({
			name: dish.name,
			priceNum: parsePrice(dish.price),
			priceStr: dish.price,
			category: dish.category,
			quantity: 1,
			tag: dish.tag
		});
	};
	const handleAddCustomizedToCart = () => {
		if (!selectedDish) return;
		addItem({
			name: selectedDish.name,
			priceNum: parsePrice(selectedDish.price),
			priceStr: selectedDish.price,
			category: selectedDish.category,
			quantity: 1,
			customization: { ...customization },
			tag: selectedDish.tag
		});
		setSelectedDish(null);
		setCustomization({
			extraCheese: false,
			extraButter: false,
			extraPaneer: false,
			spiceLevel: "Medium",
			notes: ""
		});
	};
	const filteredDishes = (0, import_react.useMemo)(() => {
		let list = [];
		if (!searchQuery.trim()) list = [...menuData[activeCategory] || []];
		else {
			const q = searchQuery.toLowerCase();
			Object.values(menuData).forEach((catList) => {
				catList.forEach((dish) => {
					if (dish.name.toLowerCase().includes(q) || dish.category.toLowerCase().includes(q) || dish.desc && dish.desc.toLowerCase().includes(q)) list.push(dish);
				});
			});
		}
		if (sortBy === "bestseller") list = list.filter((d) => d.tag?.toLowerCase().includes("bestseller") || d.tag?.toLowerCase().includes("popular"));
		else if (sortBy === "price-asc") list.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
		else if (sortBy === "price-desc") list.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
		return list;
	}, [
		activeCategory,
		searchQuery,
		menuData,
		sortBy
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative min-h-screen pb-40 pt-32",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticleField, { count: 30 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-300/40 pb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-amber-600 text-xs tracking-widest uppercase mb-1 font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: orderConfig.greeting })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl sm:text-4xl md:text-5xl text-stone-900 font-extrabold drop-shadow-sm",
							children: orderConfig.headline
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white/95 p-4 rounded-2xl flex flex-wrap items-center gap-4 border border-amber-200 shadow-md text-stone-800",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-stone-500 font-medium",
										children: "Delivering to "
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-amber-700 font-bold text-sm",
										children: orderConfig.deliveryLocation
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-4 w-[1px] bg-amber-200 hidden sm:inline-block" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-2.5 w-2.5 rounded-full ${orderConfig.isOpen ? "bg-emerald-500" : "bg-red-500"}` }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: orderConfig.isOpen ? "text-emerald-700 font-bold" : "text-red-600 font-bold",
											children: orderConfig.isOpen ? "Open Now" : "Closed"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-stone-500 font-medium",
											children: ["· ", orderConfig.deliveryTime]
										})
									]
								})
							]
						})]
					}),
					!searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThaliCarousel3D, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-500" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									suppressHydrationWarning: true,
									type: "text",
									placeholder: "Search Paneer, Pizza, Dosa, Cold Coffee, Thali...",
									value: searchQuery,
									onChange: (e) => setSearchQuery(e.target.value),
									className: "w-full rounded-2xl border border-amber-200 bg-white pl-12 pr-14 py-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none shadow-md font-medium"
								}),
								searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									suppressHydrationWarning: true,
									onClick: () => setSearchQuery(""),
									className: "absolute right-4 top-1/2 -translate-y-1/2 px-3 py-1 text-xs font-extrabold text-stone-950 bg-amber-400 rounded-lg hover:bg-amber-300",
									children: "Clear"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-3 overflow-x-auto no-scrollbar py-1",
							children: [
								{
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-amber-400" }),
									text: "Delivery in 30 Min"
								},
								{
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-emerald-400" }),
									text: "100% Pure Veg"
								},
								{
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 text-amber-400 fill-amber-400" }),
									text: "4.9 Customer Rating"
								},
								{
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Utensils, { className: "h-4 w-4 text-amber-400" }),
									text: "Freshly Prepared"
								},
								{
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-4 w-4 text-orange-400" }),
									text: "Hot & Fresh Guaranteed"
								}
							].map((badge, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-full border border-amber-200 bg-white px-4 py-2 text-xs text-stone-700 font-bold shrink-0 shadow-sm",
								children: [badge.icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: badge.text })]
							}, idx))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-12 py-3 border-b border-amber-200/60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl sm:text-3xl text-stone-900 font-extrabold",
								children: !searchQuery ? "🤤 Craving Something Delicious?" : "Search Results"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [[
									{
										id: "default",
										label: "All"
									},
									{
										id: "bestseller",
										label: "Bestsellers"
									},
									{
										id: "price-asc",
										label: "Price: Low to High"
									},
									{
										id: "price-desc",
										label: "Price: High to Low"
									}
								].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setSortBy(f.id),
									className: `rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${sortBy === f.id ? "bg-orange-500 text-white shadow-sm" : "bg-white border border-amber-200 text-stone-700 hover:border-amber-400"}`,
									children: f.label
								}, f.id)), (searchQuery || sortBy !== "default") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setSearchQuery("");
										setSortBy("default");
									},
									className: "rounded-full px-3 py-1.5 text-xs font-semibold text-orange-600 hover:bg-orange-50",
									children: "Clear Filters"
								})]
							})]
						}), !searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full overflow-x-auto no-scrollbar py-2 px-0.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-2.5 min-w-max pb-1",
								children: CATEGORIES.map((c) => {
									const isActive = activeCategory === c;
									const firstDish = menuData[c]?.[0];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										suppressHydrationWarning: true,
										type: "button",
										onClick: () => setActiveCategory(c),
										className: `group shrink-0 w-36 rounded-2xl border p-2.5 text-center transition-all duration-300 ${isActive ? "border-[#D99018] bg-[#D99018] text-white shadow-md" : "border-[#F0DDBE] bg-[#FFFCF6] text-[#28170F] hover:border-[#D99018]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-20 w-full overflow-hidden rounded-xl bg-[#FFF8ED]",
											children: firstDish && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: getDishImage(firstDish),
												alt: c,
												width: 140,
												height: 80,
												loading: "lazy",
												className: "h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 text-xs font-bold leading-tight line-clamp-2",
											children: c
										})]
									}, c);
								})
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
						children: filteredDishes.map((dish, i) => {
							const inCartItem = items.find((it) => it.name === dish.name);
							const qty = inCartItem ? inCartItem.quantity : 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
								initial: {
									opacity: 0,
									y: 20
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									delay: Math.min(i * .03, .3),
									duration: .4
								},
								className: "bg-[#FFFCF6] group relative overflow-hidden rounded-2xl flex flex-col justify-between border border-[#F0DDBE] hover:border-[#D99018] hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-lg text-[#28170F]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative h-48 w-full overflow-hidden bg-[#FFF8ED]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: getDishImage(dish),
											alt: dish.name,
											width: 400,
											height: 300,
											className: "h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500",
											loading: "lazy"
										}),
										dish.tag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute top-3 left-3 shrink-0 rounded-full bg-[#D99018] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow",
											children: dish.tag
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setFavorites((prev) => ({
												...prev,
												[dish.name]: !prev[dish.name]
											})),
											"aria-label": `Favorite ${dish.name}`,
											className: "absolute top-3 right-3 rounded-full bg-white/90 p-2 text-[#321A0D] shadow hover:scale-110 transition",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-4 w-4 ${favorites[dish.name] ? "fill-red-500 text-red-500" : ""}` })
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
											className: "mt-2 font-display text-xl leading-snug text-[#28170F] font-bold group-hover:text-[#D99018] transition-colors",
											children: dish.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1.5 text-xs leading-relaxed text-[#28170F]/70 line-clamp-2",
											children: dish.desc || "Freshly prepared 100% pure veg delicacy."
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-t border-[#F0DDBE] p-4 bg-[#FFF8ED]/70",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display text-xl text-[#321A0D] font-extrabold",
										children: dish.price
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											suppressHydrationWarning: true,
											onClick: () => setSelectedDish(dish),
											className: "rounded-lg border border-[#F0DDBE] bg-white p-2 text-[#D99018] hover:bg-[#FFF8ED] transition",
											title: "Customize Dish",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-4 w-4" })
										}), isMounted && qty > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 bg-[#D99018] text-white rounded-full px-3 py-1.5 font-bold text-xs shadow-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													suppressHydrationWarning: true,
													onClick: () => updateQuantity(inCartItem.id, -1),
													className: "hover:scale-125 transition",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-3.5 w-3.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "min-w-[16px] text-center font-extrabold",
													children: qty
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													suppressHydrationWarning: true,
													onClick: () => updateQuantity(inCartItem.id, 1),
													className: "hover:scale-125 transition",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" })
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											suppressHydrationWarning: true,
											onClick: () => handleAddToCart(dish),
											className: "bg-[#D99018] hover:bg-[#b87710] text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), " Add"]
										})]
									})]
								})]
							}, dish.name + i);
						})
					})
				]
			}),
			isMounted && totalCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					y: 50,
					opacity: 0
				},
				animate: {
					y: 0,
					opacity: 1
				},
				className: "fixed bottom-6 inset-x-6 z-40 max-w-xl mx-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					suppressHydrationWarning: true,
					onClick: () => setIsCartOpen(true),
					className: "btn-gold w-full py-4 px-6 rounded-2xl flex items-center justify-between shadow-[0_10px_35px_-8px_var(--gold)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-8 w-8 items-center justify-center rounded-full bg-onyx text-gold font-bold text-xs",
							children: totalCount
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs uppercase tracking-wider text-onyx/70 font-semibold",
								children: "View Shopping Cart"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm font-bold text-onyx",
								children: [
									"₹",
									subtotal,
									" + Taxes"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 font-bold text-xs uppercase tracking-wider text-onyx",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Checkout" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: isCartOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: { x: "100%" },
					animate: { x: 0 },
					exit: { x: "100%" },
					transition: {
						type: "spring",
						damping: 25,
						stiffness: 200
					},
					className: "w-full max-w-md bg-onyx border-l border-gold/25 h-full p-6 flex flex-col justify-between overflow-y-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-gold/20 pb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-5 w-5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl text-ivory",
									children: [
										"Your Food Cart (",
										totalCount,
										")"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								suppressHydrationWarning: true,
								onClick: () => setIsCartOpen(false),
								className: "rounded-full p-2 text-ivory/60 hover:text-gold transition",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 space-y-4",
							children: items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-gold/15 bg-onyx/50 p-3 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: getDishImage({
											...it,
											price: it.priceStr
										}),
										alt: it.name,
										className: "h-12 w-12 rounded-lg object-cover shrink-0 border border-gold/20"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-sm font-medium text-ivory",
											children: it.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-gold font-display",
											children: it.priceStr
										}),
										it.customization && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] text-ivory/50 mt-0.5 space-x-1",
											children: [
												it.customization.extraCheese && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+Extra Cheese" }),
												it.customization.extraPaneer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+Extra Paneer" }),
												it.customization.spiceLevel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["• ", it.customization.spiceLevel] })
											]
										})
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 border border-gold/30 rounded-lg px-2 py-1 text-gold text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											suppressHydrationWarning: true,
											onClick: () => updateQuantity(it.id, -1),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-3 w-3" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold",
											children: it.quantity
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											suppressHydrationWarning: true,
											onClick: () => updateQuantity(it.id, 1),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3 w-3" })
										})
									]
								})]
							}, it.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 pt-4 border-t border-gold/15",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleApplyCoupon,
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gold/60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Coupon (ROYAL100, CLASSY10)",
											value: couponInput,
											onChange: (e) => setCouponInput(e.target.value),
											className: "w-full rounded-xl border border-gold/25 bg-onyx/70 pl-9 pr-3 py-2 text-xs text-ivory uppercase placeholder:normal-case placeholder:text-ivory/40 focus:border-gold focus:outline-none"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										suppressHydrationWarning: true,
										type: "submit",
										className: "btn-gold px-3 text-xs",
										children: "Apply"
									})]
								}),
								appliedCoupon && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 text-xs text-emerald-400 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Coupon '",
										appliedCoupon,
										"' Applied!"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										suppressHydrationWarning: true,
										onClick: () => setAppliedCoupon(null),
										className: "text-ivory/50 underline text-[10px]",
										children: "Remove"
									})]
								}),
								couponError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 text-xs text-rose-400",
									children: couponError
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 space-y-2 rounded-2xl border border-gold/20 bg-onyx/40 p-4 text-xs text-ivory/70",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Item Subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", subtotal] })]
								}),
								discountAmount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-emerald-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Coupon Discount" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["-₹", discountAmount] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Delivery Fee" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", deliveryFee] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GST (5%)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", gstAmount] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between pt-2 border-t border-gold/15 text-sm font-bold text-ivory",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Grand Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-gold-shine",
										children: ["₹", grandTotal]
									})]
								})
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 pt-4 border-t border-gold/20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							suppressHydrationWarning: true,
							onClick: () => {
								setIsCartOpen(false);
								setIsCheckoutOpen(true);
							},
							className: "btn-gold w-full py-4 text-sm font-bold flex items-center justify-center gap-2",
							children: ["Proceed to Payment & Checkout", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })]
						})
					})]
				})
			}) }),
			selectedDish && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						scale: .9,
						opacity: 0
					},
					animate: {
						scale: 1,
						opacity: 1
					},
					className: "w-full max-w-md glass-panel rounded-3xl p-6 relative space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-gold/20 pb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-xl text-ivory",
								children: ["Customize ", selectedDish.name]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								suppressHydrationWarning: true,
								onClick: () => setSelectedDish(null),
								className: "text-ivory/60 hover:text-gold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[10px] uppercase tracking-[0.2em] text-gold font-semibold",
							children: "Extra Add-ons"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between p-2.5 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-ivory",
										children: "Extra Cheese (+₹40)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: customization.extraCheese,
										onChange: (e) => setCustomization({
											...customization,
											extraCheese: e.target.checked
										}),
										className: "accent-gold h-4 w-4"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between p-2.5 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-ivory",
										children: "Extra Paneer (+₹50)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: customization.extraPaneer,
										onChange: (e) => setCustomization({
											...customization,
											extraPaneer: e.target.checked
										}),
										className: "accent-gold h-4 w-4"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between p-2.5 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-ivory",
										children: "Extra Butter (+₹25)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: customization.extraButter,
										onChange: (e) => setCustomization({
											...customization,
											extraButter: e.target.checked
										}),
										className: "accent-gold h-4 w-4"
									})]
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[10px] uppercase tracking-[0.2em] text-gold font-semibold",
							children: "Spice Level"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 grid grid-cols-3 gap-2",
							children: [
								"Mild",
								"Medium",
								"Extra Spicy"
							].map((level) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								suppressHydrationWarning: true,
								type: "button",
								onClick: () => setCustomization({
									...customization,
									spiceLevel: level
								}),
								className: "py-2 rounded-xl border text-xs font-medium transition " + (customization.spiceLevel === level ? "bg-gold text-onyx border-gold" : "bg-onyx/50 border-gold/20 text-ivory/70 hover:border-gold/40"),
								children: level
							}, level))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[10px] uppercase tracking-[0.2em] text-ivory/60",
							children: "Cooking Instructions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							placeholder: "e.g. Less oil, make crisp...",
							value: customization.notes,
							onChange: (e) => setCustomization({
								...customization,
								notes: e.target.value
							}),
							className: "mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-3.5 py-2 text-xs text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							suppressHydrationWarning: true,
							onClick: handleAddCustomizedToCart,
							className: "btn-gold w-full py-3.5 text-xs font-bold",
							children: "Add Customized Item to Cart"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckoutModal, {
				isOpen: isCheckoutOpen,
				onClose: () => setIsCheckoutOpen(false),
				couponCode: appliedCoupon || "",
				discountAmount,
				deliveryFee,
				gstAmount,
				grandTotal,
				onOrderSuccess: (orderId) => {
					setIsCheckoutOpen(false);
					navigate({
						to: `/order-tracking/$orderId`,
						params: { orderId }
					});
				}
			})
		]
	}) });
}
//#endregion
export { OrderOnlinePage as component };
