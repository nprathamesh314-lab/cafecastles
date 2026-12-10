import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CYnEYIj8.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { i as AnimatePresence, r as motion } from "../_libs/framer-motion.mjs";
import { t as PageTransition } from "./PageTransition-BbNSGeUr.mjs";
import { B as CircleAlert, E as Mail, F as ExternalLink, G as Check, L as Clock, S as MessageSquare, T as MapPin, U as ChevronDown, _ as Plus, f as ShieldCheck, i as Users, k as Leaf, l as Sparkles, r as UtensilsCrossed, v as Phone, x as Minus, y as PenLine } from "../_libs/lucide-react.mjs";
import { t as hero_interior_default } from "./hero-interior-Bg4mT5pM.mjs";
import { n as events_default, t as coffee_default } from "./coffee-4b9TjPga.mjs";
import { t as confetti_module_default } from "../_libs/canvas-confetti.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reserve-BXY9oyfG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RESTAURANT_PHONE = "+91 73778 77873";
var RESTAURANT_WHATSAPP = "917377877873";
var RESTAURANT_EMAIL = "reservations@classycastle.in";
var MAPS_URL = "https://maps.app.goo.gl/ziREU4pP7fGwd3A37?g_st=aw";
var TIME_SLOTS = [
	{
		label: "11:30 AM",
		value: "11:30",
		hour: 11,
		minute: 30
	},
	{
		label: "12:30 PM",
		value: "12:30",
		hour: 12,
		minute: 30
	},
	{
		label: "01:30 PM",
		value: "13:30",
		hour: 13,
		minute: 30
	},
	{
		label: "02:30 PM",
		value: "14:30",
		hour: 14,
		minute: 30
	},
	{
		label: "05:30 PM",
		value: "17:30",
		hour: 17,
		minute: 30
	},
	{
		label: "06:30 PM",
		value: "18:30",
		hour: 18,
		minute: 30
	},
	{
		label: "07:30 PM",
		value: "19:30",
		hour: 19,
		minute: 30
	},
	{
		label: "08:30 PM",
		value: "20:30",
		hour: 20,
		minute: 30
	},
	{
		label: "09:30 PM",
		value: "21:30",
		hour: 21,
		minute: 30
	},
	{
		label: "10:30 PM",
		value: "22:30",
		hour: 22,
		minute: 30
	}
];
var OCCASIONS = [
	"Family Dinner",
	"Birthday",
	"Anniversary",
	"Business Meeting",
	"Other"
];
var FAQS = [
	{
		q: "Do I need to pay an advance deposit to reserve a table?",
		a: "No advance payment is required for regular dining reservations. For large group celebrations of 10+ guests, our team may call to confirm your setup."
	},
	{
		q: "How long is my table held after the reserved time?",
		a: "We hold reserved tables for up to 15 minutes past your booking time. Please call us if you are running late."
	},
	{
		q: "Is the entire kitchen 100% pure vegetarian?",
		a: "Yes, Classy Castle serves 100% pure vegetarian cuisine prepared in a dedicated pure-veg kitchen."
	},
	{
		q: "Can I request birthday or anniversary table decorations?",
		a: "Yes! Select your occasion in the form and mention your preferences in Special Requests—our team will coordinate with you."
	}
];
function ReservePage() {
	const todayStr = (0, import_react.useMemo)(() => (/* @__PURE__ */ new Date()).toISOString().split("T")[0], []);
	const [step, setStep] = (0, import_react.useState)("form");
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)("");
	const [reservationId, setReservationId] = (0, import_react.useState)("");
	const [dbRecordId, setDbRecordId] = (0, import_react.useState)(null);
	const [openFaq, setOpenFaq] = (0, import_react.useState)(0);
	const [cancelled, setCancelled] = (0, import_react.useState)(false);
	const [guestCount, setGuestCount] = (0, import_react.useState)(2);
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		phone: "",
		email: "",
		date: todayStr,
		time: "19:30",
		occasion: "Family Dinner",
		specialRequest: ""
	});
	const isSlotDisabled = (hour, minute) => {
		if (form.date > todayStr) return false;
		if (form.date < todayStr) return true;
		const now = /* @__PURE__ */ new Date();
		const slotTime = /* @__PURE__ */ new Date();
		slotTime.setHours(hour, minute, 0, 0);
		return slotTime.getTime() <= now.getTime() + 900 * 1e3;
	};
	(0, import_react.useEffect)(() => {
		const current = TIME_SLOTS.find((s) => s.value === form.time);
		if (!current || isSlotDisabled(current.hour, current.minute)) {
			const nextAvailable = TIME_SLOTS.find((s) => !isSlotDisabled(s.hour, s.minute));
			if (nextAvailable) setForm((prev) => ({
				...prev,
				time: nextAvailable.value
			}));
		}
	}, [form.date]);
	const validateForm = () => {
		if (form.name.trim().length < 2) return "Please enter your full name (at least 2 characters).";
		if (form.phone.replace(/\D/g, "").length !== 10) return "Please enter a valid 10-digit Indian mobile number.";
		if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Please enter a valid email address.";
		if (!form.date || form.date < todayStr) return "Please select today or a future date.";
		const slot = TIME_SLOTS.find((s) => s.value === form.time);
		if (!slot || isSlotDisabled(slot.hour, slot.minute)) return "Please select an available dining time slot.";
		return null;
	};
	const handleReviewSummary = (e) => {
		e.preventDefault();
		const err = validateForm();
		if (err) {
			setErrorMsg(err);
			return;
		}
		setErrorMsg("");
		setStep("summary");
	};
	const selectedSlotLabel = TIME_SLOTS.find((s) => s.value === form.time)?.label || form.time;
	const getWhatsAppUrl = (resId) => {
		const text = `🏰 *TABLE RESERVATION (${resId}) - CLASSY CASTLE*\n\n👤 *Name:* ${form.name}\n📞 *Phone:* +91 ${form.phone}\n📧 *Email:* ${form.email || "N/A"}\n👥 *Guests:* ${guestCount} ${guestCount === 1 ? "Guest" : "Guests"}\n📅 *Date:* ${form.date}\n⏰ *Time:* ${selectedSlotLabel}\n🎉 *Occasion:* ${form.occasion}\n` + (form.specialRequest ? `📝 *Special Request:* ${form.specialRequest}\n` : "");
		return `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(text)}`;
	};
	const handleConfirmBooking = async () => {
		setIsSubmitting(true);
		setErrorMsg("");
		const fullPhone = `+91 ${form.phone.replace(/\D/g, "")}`;
		const guestsLabel = `${guestCount} ${guestCount === 1 ? "Guest" : "Guests"}`;
		const newResId = `CC-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
		try {
			const { data: existing } = await supabase.from("reservations").select("id").eq("phone", fullPhone).eq("booking_date", form.date).eq("booking_time", form.time).limit(1);
			if (Array.isArray(existing) && existing.length > 0) {
				setErrorMsg("A reservation with this mobile number already exists for this date and time.");
				setIsSubmitting(false);
				return;
			}
			const { data: inserted, error: insertError } = await supabase.from("reservations").insert([{
				name: form.name.trim(),
				phone: fullPhone,
				email: form.email.trim(),
				guests: guestsLabel,
				booking_date: form.date,
				booking_time: form.time,
				occasion: form.occasion,
				special_request: form.specialRequest.trim(),
				notification_email: RESTAURANT_EMAIL,
				status: "Confirmed"
			}]).select("id").single();
			if (insertError) {
				setErrorMsg("Could not confirm your reservation right now. Please try again or call us.");
				setIsSubmitting(false);
				return;
			}
			if (inserted && typeof inserted === "object" && "id" in inserted) setDbRecordId(String(inserted.id));
			await supabase.functions.invoke("send-booking-email", { body: {
				...form,
				phone: fullPhone,
				guests: guestsLabel,
				reservationId: newResId,
				targetEmail: RESTAURANT_EMAIL
			} }).catch(() => {});
			setReservationId(newResId);
			setCancelled(false);
			setStep("confirmed");
			confetti_module_default({
				particleCount: 120,
				spread: 80,
				origin: { y: .4 },
				colors: [
					"#D99018",
					"#F0DDBE",
					"#321A0D"
				]
			});
		} catch {
			setErrorMsg("Network error while confirming reservation. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};
	const handleCancelReservation = async () => {
		if (!dbRecordId) return;
		await supabase.from("reservations").update({ status: "Cancelled" }).eq("id", dbRecordId);
		setCancelled(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-[#FFF8ED] text-[#28170F] pt-24 pb-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 space-y-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.section, {
					initial: {
						opacity: 0,
						y: 18
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: { duration: .45 },
					className: "overflow-hidden rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] shadow-md",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid lg:grid-cols-12 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-7 p-6 sm:p-10 md:p-12 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 rounded-full border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#D99018]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Royal Table Reservation" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-[#321A0D]",
									children: "Book Your Dining Experience"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "max-w-xl text-sm sm:text-base text-[#28170F]/75 leading-relaxed",
									children: "Make every occasion special at Classy Castle. Enjoy pure vegetarian fine dining, warm hospitality, and memorable evenings in Kharadi, Pune."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-[#321A0D]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-[#D99018]" }), "Open Daily: 11:00 AM – 11:30 PM"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-[#D99018]" }), "Riverfront Rd, Thite Nagar, Kharadi"]
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-5 h-64 sm:h-80 lg:h-full min-h-[280px] overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: hero_interior_default,
								alt: "Classy Castle Luxury Dining Interior",
								width: 600,
								height: 420,
								className: "h-full w-full object-cover hover:scale-105 transition-transform duration-700"
							})
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-8 lg:grid-cols-12 items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-4 space-y-4 rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-8 shadow-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-bold text-[#321A0D]",
								children: "Reservation Details"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#28170F]/70 leading-relaxed",
								children: "Reserve online in seconds. Receive instant confirmation and share details directly with our team via WhatsApp or email."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3 pt-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3 rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 text-[#D99018] mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-[#321A0D]",
												children: "Concierge Desk"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: `tel:${RESTAURANT_PHONE}`,
												className: "text-[#D99018] hover:underline",
												children: RESTAURANT_PHONE
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3 rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4 text-[#D99018] mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-[#321A0D]",
												children: "Reservation Email"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#28170F]/75",
												children: RESTAURANT_EMAIL
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3 rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-[#D99018] mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-[#321A0D]",
												children: "Dining Hours"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#28170F]/75",
												children: "11:00 AM – 11:30 PM (Mon–Sun)"
											})]
										})]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-8 rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-8 shadow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatePresence, {
							mode: "wait",
							children: [
								step === "form" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.form, {
									initial: {
										opacity: 0,
										y: 10
									},
									animate: {
										opacity: 1,
										y: 0
									},
									exit: {
										opacity: 0,
										y: -10
									},
									onSubmit: handleReviewSummary,
									className: "space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center justify-between border-b border-[#F0DDBE] pb-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold uppercase tracking-widest text-[#D99018]",
												children: "Step 1 of 2"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "font-display text-2xl sm:text-3xl font-bold text-[#321A0D]",
												children: "Fill Your Booking Details"
											})] })
										}),
										errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-700 font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-4 sm:grid-cols-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-xs font-bold uppercase tracking-wider text-[#321A0D]",
													children: "Full Name *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													required: true,
													placeholder: "e.g. Rahul Sharma",
													value: form.name,
													onChange: (e) => setForm({
														...form,
														name: e.target.value
													}),
													className: "mt-1.5 w-full rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 text-sm text-[#28170F] placeholder:text-[#28170F]/40 focus:border-[#D99018] focus:outline-none"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-xs font-bold uppercase tracking-wider text-[#321A0D]",
													children: "Mobile Number *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-1.5 flex items-center rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] focus-within:border-[#D99018]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "border-r border-[#F0DDBE] px-3 py-3 text-sm font-bold text-[#321A0D]",
														children: "+91"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "tel",
														required: true,
														maxLength: 10,
														placeholder: "9876543210",
														value: form.phone,
														onChange: (e) => setForm({
															...form,
															phone: e.target.value.replace(/\D/g, "")
														}),
														className: "w-full bg-transparent px-3 py-3 text-sm text-[#28170F] placeholder:text-[#28170F]/40 focus:outline-none"
													})]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-xs font-bold uppercase tracking-wider text-[#321A0D]",
													children: "Email Address (Optional)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "email",
													placeholder: "you@example.com",
													value: form.email,
													onChange: (e) => setForm({
														...form,
														email: e.target.value
													}),
													className: "mt-1.5 w-full rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 text-sm text-[#28170F] placeholder:text-[#28170F]/40 focus:border-[#D99018] focus:outline-none"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-xs font-bold uppercase tracking-wider text-[#321A0D]",
													children: "Number of Guests *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-1.5 flex items-center justify-between rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setGuestCount((g) => Math.max(1, g - 1)),
															"aria-label": "Decrease guests",
															className: "rounded-lg bg-white border border-[#F0DDBE] p-2 text-[#321A0D] hover:border-[#D99018] transition",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-4 w-4" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2 text-sm font-bold text-[#321A0D]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4 text-[#D99018]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																guestCount,
																" ",
																guestCount === 1 ? "Guest" : "Guests"
															] })]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setGuestCount((g) => Math.min(20, g + 1)),
															"aria-label": "Increase guests",
															className: "rounded-lg bg-white border border-[#F0DDBE] p-2 text-[#321A0D] hover:border-[#D99018] transition",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
														})
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-xs font-bold uppercase tracking-wider text-[#321A0D]",
													children: "Select Date *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "relative mt-1.5",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "date",
														required: true,
														min: todayStr,
														value: form.date,
														onChange: (e) => setForm({
															...form,
															date: e.target.value
														}),
														className: "w-full rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 text-sm text-[#28170F] focus:border-[#D99018] focus:outline-none"
													})
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-xs font-bold uppercase tracking-wider text-[#321A0D]",
													children: "Occasion"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													value: form.occasion,
													onChange: (e) => setForm({
														...form,
														occasion: e.target.value
													}),
													className: "mt-1.5 w-full rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 text-sm text-[#28170F] focus:border-[#D99018] focus:outline-none",
													children: OCCASIONS.map((occ) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: occ,
														children: occ
													}, occ))
												})] })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-bold uppercase tracking-wider text-[#321A0D]",
											children: "Select Available Time Slot *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 grid grid-cols-2 sm:grid-cols-5 gap-2",
											children: TIME_SLOTS.map((slot) => {
												const disabled = isSlotDisabled(slot.hour, slot.minute);
												const selected = form.time === slot.value;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled,
													onClick: () => setForm({
														...form,
														time: slot.value
													}),
													className: `rounded-xl px-3 py-2.5 text-xs font-bold transition ${disabled ? "border border-[#F0DDBE]/60 bg-stone-100 text-stone-400 cursor-not-allowed line-through" : selected ? "bg-[#D99018] text-white shadow-sm" : "border border-[#F0DDBE] bg-[#FFF8ED] text-[#321A0D] hover:border-[#D99018]"}`,
													children: slot.label
												}, slot.value);
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-bold uppercase tracking-wider text-[#321A0D]",
											children: "Special Requests (Optional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 3,
											placeholder: "Window seat, Jain food preference, birthday cake arrangement...",
											value: form.specialRequest,
											onChange: (e) => setForm({
												...form,
												specialRequest: e.target.value
											}),
											className: "mt-1.5 w-full rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 text-sm text-[#28170F] placeholder:text-[#28170F]/40 focus:border-[#D99018] focus:outline-none"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "w-full rounded-full bg-[#D99018] hover:bg-[#b87710] py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition",
											children: "Review Reservation Summary"
										})
									]
								}, "form"),
								step === "summary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
									initial: {
										opacity: 0,
										y: 10
									},
									animate: {
										opacity: 1,
										y: 0
									},
									exit: {
										opacity: 0,
										y: -10
									},
									className: "space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between border-b border-[#F0DDBE] pb-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold uppercase tracking-widest text-[#D99018]",
												children: "Step 2 of 2"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "font-display text-2xl sm:text-3xl font-bold text-[#321A0D]",
												children: "Reservation Summary"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setStep("form"),
												className: "inline-flex items-center gap-1.5 rounded-full border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-2 text-xs font-bold text-[#321A0D] hover:border-[#D99018]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "h-3.5 w-3.5 text-[#D99018]" }), "Edit Booking"]
											})]
										}),
										errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-700 font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-4 sm:grid-cols-2 rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-5 text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] uppercase tracking-wider text-[#28170F]/60",
													children: "Guest Name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-bold text-[#321A0D]",
													children: form.name
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] uppercase tracking-wider text-[#28170F]/60",
													children: "Mobile Number"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-bold text-[#321A0D]",
													children: ["+91 ", form.phone]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] uppercase tracking-wider text-[#28170F]/60",
													children: "Date & Time"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-bold text-[#321A0D]",
													children: [
														form.date,
														" · ",
														selectedSlotLabel
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] uppercase tracking-wider text-[#28170F]/60",
													children: "Party Size & Occasion"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-bold text-[#321A0D]",
													children: [
														guestCount,
														" ",
														guestCount === 1 ? "Guest" : "Guests",
														" · ",
														form.occasion
													]
												})] }),
												form.specialRequest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[11px] uppercase tracking-wider text-[#28170F]/60",
														children: "Special Requests"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[#321A0D]",
														children: form.specialRequest
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setStep("form"),
												className: "flex-1 rounded-full border border-[#F0DDBE] bg-white py-3.5 text-xs font-bold uppercase tracking-wider text-[#321A0D] hover:border-[#D99018]",
												children: "Edit Booking"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isSubmitting,
												onClick: handleConfirmBooking,
												className: "flex-[2] rounded-full bg-[#D99018] hover:bg-[#b87710] py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition disabled:opacity-60",
												children: isSubmitting ? "Confirming..." : "Confirm Table Reservation"
											})]
										})
									]
								}, "summary"),
								step === "confirmed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
									initial: {
										opacity: 0,
										scale: .96
									},
									animate: {
										opacity: 1,
										scale: 1
									},
									className: "py-6 text-center space-y-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-8 w-8" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "rounded-full bg-[#FFF8ED] border border-[#F0DDBE] px-3 py-1 text-xs font-mono font-bold text-[#D99018]",
												children: ["Reservation ID: ", reservationId]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "mt-3 font-display text-3xl font-bold text-[#321A0D]",
												children: cancelled ? "Reservation Cancelled" : "Your Table is Confirmed!"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-sm text-[#28170F]/75",
												children: cancelled ? "Your reservation has been cancelled." : `We look forward to hosting ${form.name} (${guestCount} ${guestCount === 1 ? "Guest" : "Guests"}) on ${form.date} at ${selectedSlotLabel}.`
											})
										] }),
										!cancelled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap justify-center gap-3 pt-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: getWhatsAppUrl(reservationId),
												target: "_blank",
												rel: "noreferrer",
												className: "inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-4 w-4" }), "Send on WhatsApp"]
											}), dbRecordId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: handleCancelReservation,
												className: "rounded-full border border-red-300 bg-red-50 px-5 py-3 text-xs font-bold text-red-700 hover:bg-red-100",
												children: "Cancel Reservation"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setStep("form");
												setCancelled(false);
											},
											className: "text-xs font-semibold text-[#D99018] hover:underline",
											children: "Make another reservation"
										})
									]
								}, "confirmed")
							]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center max-w-2xl mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold uppercase tracking-widest text-[#D99018]",
							children: "The Classy Castle Promise"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-3xl sm:text-4xl font-bold text-[#321A0D]",
							children: "Why Dine With Us?"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-6 sm:grid-cols-3",
						children: [
							{
								icon: Leaf,
								title: "100% Pure Vegetarian",
								desc: "Dedicated pure-veg kitchen crafting authentic Indian, South Indian, and Continental dishes."
							},
							{
								icon: UtensilsCrossed,
								title: "Freshly Prepared",
								desc: "Every dish is cooked to order using handpicked spices, fresh paneer, and seasonal produce."
							},
							{
								icon: ShieldCheck,
								title: "Warm Hospitality",
								desc: "Comfortable family seating, celebration arrangements, and attentive table service."
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-7 w-7 text-[#D99018]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-4 font-display text-xl font-bold text-[#321A0D]",
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs leading-relaxed text-[#28170F]/70",
									children: item.desc
								})
							]
						}, item.title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl font-bold text-[#321A0D] text-center",
						children: "Inside Classy Castle"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-6 sm:grid-cols-3",
						children: [
							{
								src: hero_interior_default,
								alt: "Main Dining Hall"
							},
							{
								src: events_default,
								alt: "Celebrations & Private Dining"
							},
							{
								src: coffee_default,
								alt: "The Castle Café"
							}
						].map((img) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "overflow-hidden rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: img.src,
								alt: img.alt,
								width: 420,
								height: 280,
								loading: "lazy",
								className: "h-56 w-full object-cover hover:scale-105 transition-transform duration-500"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3 text-center text-xs font-bold text-[#321A0D]",
								children: img.alt
							})]
						}, img.alt))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-8 lg:grid-cols-2 items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-8 shadow-sm space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-bold text-[#321A0D]",
								children: "Location & Directions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-[#28170F]/75",
								children: "Riverfront Rd, Thite Nagar, Kharadi, Pune — Valet parking available."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: MAPS_URL,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow transition",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }),
									"Open in Google Maps",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-4 border-t border-[#F0DDBE]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold text-[#321A0D]",
									children: "Reservation & Cancellation Policy"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "mt-2 space-y-1.5 text-xs text-[#28170F]/75 list-disc pl-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tables are held for 15 minutes past your reserved slot." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No cancellation fee applies; please cancel or inform us at least 1 hour prior." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"For parties of 10+, please call ",
											RESTAURANT_PHONE,
											" to confirm custom seating."
										] })
									]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-8 shadow-sm space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold text-[#321A0D]",
							children: "Frequently Asked Questions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2.5",
							children: FAQS.map((item, idx) => {
								const isOpen = openFaq === idx;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setOpenFaq(isOpen ? null : idx),
										className: "flex w-full items-center justify-between p-4 text-left text-xs font-bold text-[#321A0D]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.q }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-4 w-4 text-[#D99018] transition-transform ${isOpen ? "rotate-180" : ""}` })]
									}), isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "px-4 pb-4 text-xs text-[#28170F]/75 leading-relaxed",
										children: item.a
									})]
								}, item.q);
							})
						})]
					})]
				})
			]
		})
	}) });
}
//#endregion
export { ReservePage as component };
