import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { i as AnimatePresence, r as motion } from "../_libs/framer-motion.mjs";
import { t as PageTransition } from "./PageTransition-BbNSGeUr.mjs";
import { t as signature_dish_default } from "./signature-dish-utzJL-re.mjs";
import { A as Instagram, C as MessageCircle, E as Mail, F as ExternalLink, K as Car, L as Clock, N as Flame, P as Facebook, T as MapPin, X as ArrowRight, i as Users, k as Leaf, l as Sparkles, t as X, v as Phone } from "../_libs/lucide-react.mjs";
import { t as hero_interior_default } from "./hero-interior-Bg4mT5pM.mjs";
import { n as events_default, t as coffee_default } from "./coffee-4b9TjPga.mjs";
import { t as thali_punjabi_default } from "./thali-punjabi-CVAEJ0xV.mjs";
import { t as thali_south_indian_default } from "./thali-south-indian-DSZbYlNc.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-GaIharOO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PHONE_DISPLAY = "+91 73778 77873";
var PHONE_TEL = "tel:+917377877873";
var WHATSAPP_URL = "https://wa.me/917377877873?text=" + encodeURIComponent("Hello Classy Castle! I would like to inquire about dining / reservations.");
var INSTAGRAM_URL = "https://www.instagram.com/classycastle_resto?igsh=dm9kMjA3MXRueG12";
var FACEBOOK_URL = "https://www.facebook.com/61573145806597/";
var EMAIL_ADDRESS = "reservations@classycastle.in";
var MAPS_URL = "https://maps.app.goo.gl/ziREU4pP7fGwd3A37?g_st=aw";
var GALLERY_IMAGES = [
	{
		src: hero_interior_default,
		title: "Royal Main Dining Hall"
	},
	{
		src: events_default,
		title: "Celebration & Event Space"
	},
	{
		src: coffee_default,
		title: "The Castle Café & Brews"
	},
	{
		src: signature_dish_default,
		title: "Wood-Fired Signature Pizza"
	},
	{
		src: thali_punjabi_default,
		title: "Premium Punjabi Veg Thali"
	},
	{
		src: thali_south_indian_default,
		title: "South Indian Special Thali"
	}
];
function ContactPage() {
	const [lightboxImg, setLightboxImg] = (0, import_react.useState)(null);
	const [isOpenNow, setIsOpenNow] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const now = /* @__PURE__ */ new Date();
		const minutes = now.getHours() * 60 + now.getMinutes();
		setIsOpenNow(minutes >= 480 && minutes <= 1410);
	}, []);
	const contactCards = [
		{
			icon: Phone,
			label: "Call Us",
			value: PHONE_DISPLAY,
			sub: "Tap to call directly",
			href: PHONE_TEL
		},
		{
			icon: MessageCircle,
			label: "WhatsApp",
			value: "Chat with Concierge",
			sub: "Instant message on WhatsApp",
			href: WHATSAPP_URL
		},
		{
			icon: Instagram,
			label: "Instagram",
			value: "@classycastle_resto",
			sub: "Follow our latest dishes & events",
			href: INSTAGRAM_URL
		},
		{
			icon: Mail,
			label: "Email",
			value: EMAIL_ADDRESS,
			sub: "Write to our hospitality team",
			href: `mailto:${EMAIL_ADDRESS}`
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#FFF8ED] text-[#28170F] pt-24 pb-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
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
							className: "lg:col-span-7 p-6 sm:p-10 md:p-12 space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 rounded-full border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#D99018]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }), "Kharadi, Pune"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-[#321A0D]",
									children: "Come Home to Classy Castle"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "max-w-xl text-sm sm:text-base text-[#28170F]/75 leading-relaxed",
									children: "Great Food. Warm Hospitality. Memorable Moments. Visit our pure vegetarian restaurant and café along Riverfront Road."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-3 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: MAPS_URL,
										target: "_blank",
										rel: "noreferrer",
										className: "inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow transition hover:-translate-y-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }), "Get Directions"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "#contact-channels",
										className: "inline-flex items-center gap-2 rounded-full border border-[#F0DDBE] bg-[#FFF8ED] hover:border-[#D99018] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#321A0D] transition hover:-translate-y-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 text-[#D99018]" }), "Contact Us"]
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-5 h-64 sm:h-80 lg:h-full min-h-[280px] overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: hero_interior_default,
								alt: "Classy Castle Restaurant & Café Interior",
								width: 600,
								height: 420,
								className: "h-full w-full object-cover hover:scale-105 transition-transform duration-700"
							})
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-8 lg:grid-cols-12 items-center rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-8 shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-7 overflow-hidden rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							title: "Classy Castle Kharadi Pune Location",
							src: "https://www.openstreetmap.org/export/embed.html?bbox=73.9300%2C18.5450%2C73.9550%2C18.5600&layer=mapnik&marker=18.5514%2C73.9410",
							className: "h-72 sm:h-96 w-full",
							loading: "lazy"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5 space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold uppercase tracking-widest text-[#D99018]",
								children: "Find Us"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 font-display text-3xl font-bold text-[#321A0D]",
								children: "Location & Directions"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4 text-sm text-[#28170F]/80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-5 w-5 text-[#D99018] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-bold text-[#321A0D]",
										children: "Full Address"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Riverfront Rd, Thite Nagar, Kharadi, Pune, Maharashtra" })] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { className: "h-5 w-5 text-[#D99018] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-bold text-[#321A0D]",
										children: "Parking & Access"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Valet parking available right at the entrance. Easy access from Kharadi Bypass." })] })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: MAPS_URL,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow transition",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }),
									"Get Directions on Google Maps",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" })
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "contact-channels",
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center max-w-2xl mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold uppercase tracking-widest text-[#D99018]",
							children: "Get In Touch"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-3xl sm:text-4xl font-bold text-[#321A0D]",
							children: "Reach Our Hospitality Desk"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
						children: contactCards.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.a, {
							href: c.href,
							target: c.href.startsWith("http") ? "_blank" : void 0,
							rel: "noreferrer",
							initial: {
								opacity: 0,
								y: 14
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: { once: true },
							transition: { delay: idx * .06 },
							className: "group rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 shadow-sm hover:border-[#D99018] hover:-translate-y-1 transition-all duration-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF8ED] border border-[#F0DDBE] text-[#D99018] group-hover:bg-[#D99018] group-hover:text-white transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(c.icon, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 text-xs font-bold uppercase tracking-wider text-[#D99018]",
									children: c.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 font-display text-lg font-bold text-[#321A0D] break-words",
									children: c.value
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 text-xs text-[#28170F]/65",
									children: c.sub
								})
							]
						}, c.label))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-10 shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 border-b border-[#F0DDBE] pb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								animate: { rotate: [
									0,
									8,
									-8,
									0
								] },
								transition: {
									duration: 4,
									repeat: Infinity,
									ease: "easeInOut"
								},
								className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF8ED] border border-[#F0DDBE] text-[#D99018]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-6 w-6" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold uppercase tracking-widest text-[#D99018]",
								children: "Opening Hours"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl sm:text-3xl font-bold text-[#321A0D]",
								children: "Restaurant & Café Timings"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-2 text-xs font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-2.5 w-2.5 rounded-full ${isOpenNow ? "bg-emerald-500" : "bg-red-500"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: isOpenNow ? "text-emerald-700" : "text-red-700",
								children: isOpenNow ? "Open Now · 7 Days a Week" : "Currently Closed"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid gap-5 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold uppercase tracking-wider text-[#D99018]",
										children: "Snacks & Breakfast"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 font-display text-lg font-bold text-[#321A0D]",
										children: "8:00 AM – 1:00 PM"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-semibold text-[#321A0D]/80",
										children: "& 4:00 PM – 9:00 PM"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold uppercase tracking-wider text-[#D99018]",
										children: "Lunch & Dinner Dining"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 font-display text-lg font-bold text-[#321A0D]",
										children: "11:00 AM – 11:30 PM"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-[#28170F]/70 mt-1",
										children: "Lunch 12 PM – 4 PM · Dinner 6 PM – 11:30 PM"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold uppercase tracking-wider text-[#D99018]",
										children: "Café, Beverages & Desserts"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 font-display text-lg font-bold text-[#321A0D]",
										children: "8:00 AM – 11:30 PM"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-[#28170F]/70 mt-1",
										children: "Open all day · 7 days a week"
									})
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center max-w-2xl mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold uppercase tracking-widest text-[#D99018]",
							children: "Visual Tour"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-3xl sm:text-4xl font-bold text-[#321A0D]",
							children: "Inside Classy Castle"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
						children: GALLERY_IMAGES.map((img) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setLightboxImg(img),
							className: "group overflow-hidden rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] text-left shadow-sm hover:border-[#D99018] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-56 w-full overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: img.src,
									alt: img.title,
									width: 420,
									height: 280,
									loading: "lazy",
									className: "h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3.5 text-xs font-bold text-[#321A0D]",
								children: img.title
							})]
						}, img.title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center max-w-2xl mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold uppercase tracking-widest text-[#D99018]",
							children: "Our Promise"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-3xl sm:text-4xl font-bold text-[#321A0D]",
							children: "Why Visit Classy Castle?"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							{
								icon: Leaf,
								title: "100% Pure Vegetarian",
								desc: "Dedicated pure-veg kitchen crafting authentic flavours with strict hygiene."
							},
							{
								icon: Flame,
								title: "Freshly Prepared Food",
								desc: "Cooked to order with aromatic spices, farm-fresh produce, and real butter."
							},
							{
								icon: Users,
								title: "Family-Friendly Dining",
								desc: "Spacious seating ideal for family dinners, birthdays, and celebrations."
							},
							{
								icon: Sparkles,
								title: "Warm Hospitality",
								desc: "Attentive table service and a welcoming castle ambiance every day."
							}
						].map((feat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(feat.icon, { className: "h-7 w-7 text-[#D99018]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-4 font-display text-xl font-bold text-[#321A0D]",
									children: feat.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs leading-relaxed text-[#28170F]/70",
									children: feat.desc
								})
							]
						}, feat.title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-[#321A0D] p-8 sm:p-12 text-center text-[#FFF8ED] shadow-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl sm:text-5xl font-bold",
							children: "Your Table is Waiting!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-xl mx-auto text-sm text-[#FFF8ED]/80",
							children: "Join us for breakfast, lunch, artisan coffee, or a royal family dinner in Kharadi."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-7 flex flex-wrap justify-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/reserve",
									className: "inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow transition",
									children: ["Reserve a Table", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/order",
									className: "inline-flex items-center gap-2 rounded-full border border-[#F0DDBE]/40 bg-white/10 hover:bg-white/20 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFF8ED] transition",
									children: "Order Food"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: PHONE_TEL,
									className: "inline-flex items-center gap-2 rounded-full border border-[#F0DDBE]/40 bg-white/10 hover:bg-white/20 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFF8ED] transition",
									children: "Contact Us"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "border-t border-[#F0DDBE] pt-10 pb-6 text-xs text-[#28170F]/75",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-xl font-bold text-[#321A0D]",
									children: "Classy Castle"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] uppercase tracking-widest text-[#D99018] font-semibold",
									children: "Restaurant & Café"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 leading-relaxed",
									children: "100% Pure Vegetarian fine dining, café, and family celebration destination."
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold uppercase tracking-wider text-[#321A0D] mb-2",
									children: "Address & Hours"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Riverfront Rd, Thite Nagar, Kharadi, Pune" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1",
									children: "Daily: 8:00 AM – 11:30 PM"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold uppercase tracking-wider text-[#321A0D] mb-2",
									children: "Contact"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: PHONE_TEL,
									className: "hover:text-[#D99018]",
									children: PHONE_DISPLAY
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `mailto:${EMAIL_ADDRESS}`,
										className: "hover:text-[#D99018]",
										children: EMAIL_ADDRESS
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: INSTAGRAM_URL,
										target: "_blank",
										rel: "noreferrer",
										"aria-label": "Instagram",
										className: "hover:text-[#D99018]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-4 w-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: FACEBOOK_URL,
										target: "_blank",
										rel: "noreferrer",
										"aria-label": "Facebook",
										className: "hover:text-[#D99018]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, { className: "h-4 w-4" })
									})]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold uppercase tracking-wider text-[#321A0D] mb-2",
								children: "Navigation"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/",
										className: "hover:text-[#D99018]",
										children: "Home"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/order",
										className: "hover:text-[#D99018]",
										children: "Order Food"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/menu",
										className: "hover:text-[#D99018]",
										children: "Menu"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/reserve",
										className: "hover:text-[#D99018]",
										children: "Reserve a Table"
									})
								]
							})] })
						]
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: lightboxImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			onClick: () => setLightboxImg(null),
			className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: { scale: .94 },
				animate: { scale: 1 },
				exit: { scale: .94 },
				onClick: (e) => e.stopPropagation(),
				className: "relative max-w-3xl w-full overflow-hidden rounded-3xl bg-[#FFFCF6] border border-[#F0DDBE] shadow-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setLightboxImg(null),
						"aria-label": "Close Lightbox",
						className: "absolute top-3 right-3 z-10 rounded-full bg-white/90 p-2 text-[#321A0D] shadow hover:bg-[#D99018] hover:text-white transition",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: lightboxImg.src,
						alt: lightboxImg.title,
						className: "max-h-[75vh] w-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-4 text-center font-display text-lg font-bold text-[#321A0D]",
						children: lightboxImg.title
					})
				]
			})
		}) })]
	}) });
}
//#endregion
export { ContactPage as component };
