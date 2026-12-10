import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { i as AnimatePresence, n as useScroll, r as motion, t as useTransform } from "../_libs/framer-motion.mjs";
import { t as PageTransition } from "./PageTransition-BbNSGeUr.mjs";
import { a as pizza_default, i as paneer_masala_default, n as dosa_idli_default, r as misal_pav_default, t as cold_coffee_default } from "./cold-coffee-BGNGJFwN.mjs";
import { H as ChevronLeft, L as Clock, M as Heart, N as Flame, V as ChevronRight, f as ShieldCheck, k as Leaf, l as Sparkles, r as UtensilsCrossed } from "../_libs/lucide-react.mjs";
import { t as hero_interior_default } from "./hero-interior-Bg4mT5pM.mjs";
import { t as thali_punjabi_default } from "./thali-punjabi-CVAEJ0xV.mjs";
import { t as thali_south_indian_default } from "./thali-south-indian-DSZbYlNc.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ParticleField } from "./ParticleField-CZoH9Bis.mjs";
import { t as SectionHeading } from "./SectionHeading-DRN4WWi4.mjs";
import { t as thali_maharashtrian_default } from "./thali-maharashtrian-ZaIs9VbV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DRXaaGs7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var menuItems = [
	{
		id: "act-01",
		title: "Artisan Cheese Corn Pizza",
		category: "Signature Dish",
		desc: "Molten mozzarella lava, sweet corn kernels, cold-pressed basil & oregano oil.",
		img: pizza_default
	},
	{
		id: "act-02",
		title: "Royal Paneer Butter Masala",
		category: "Clay Oven",
		desc: "Fresh cottage cheese cubes simmered in rich cashew tomato gravy with tandoori naan.",
		img: paneer_masala_default
	},
	{
		id: "act-03",
		title: "Special Maharashtrian Misal Pav",
		category: "Regional Favorite",
		desc: "Spicy moth bean gravy served with crunch farsan, lemon wedge & soft buttered pav.",
		img: misal_pav_default
	},
	{
		id: "act-04",
		title: "Ghee Podi Masala Dosa",
		category: "South Indian Special",
		desc: "Crispy rice crepe roasted in pure cow ghee and aromatic podi spice mix.",
		img: dosa_idli_default
	},
	{
		id: "act-05",
		title: "Thick Cold Coffee with Ice Cream",
		category: "Artisan Brew",
		desc: "Rich espresso blend topped with vanilla bean ice cream & dark chocolate drizzle.",
		img: cold_coffee_default
	}
];
function MenuShowcase() {
	const [activeIndex, setActiveIndex] = (0, import_react.useState)(0);
	const [isHovered, setIsHovered] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (isHovered) return;
		const interval = setInterval(() => {
			setActiveIndex((prev) => (prev + 1) % menuItems.length);
		}, 3500);
		return () => clearInterval(interval);
	}, [isHovered]);
	const handleNext = (0, import_react.useCallback)(() => {
		setActiveIndex((prev) => (prev + 1) % menuItems.length);
	}, []);
	const handlePrev = (0, import_react.useCallback)(() => {
		setActiveIndex((prev) => (prev - 1 + menuItems.length) % menuItems.length);
	}, []);
	const handleDragEnd = (_e, { offset }) => {
		const swipe = offset.x;
		if (swipe < -50) handleNext();
		else if (swipe > 50) handlePrev();
	};
	const [windowWidth, setWindowWidth] = (0, import_react.useState)(typeof window !== "undefined" ? window.innerWidth : 1200);
	(0, import_react.useEffect)(() => {
		const handleResize = () => setWindowWidth(window.innerWidth);
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);
	const isMobile = windowWidth < 768;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative w-full overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#FFFDF9] to-[#FAF6F0] py-20 md:py-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0 pointer-events-none overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 h-[60vh] w-[60vw] max-w-[800px] rounded-full bg-amber-200/25 blur-[120px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] left-[-10%] h-[50vh] w-[50vw] rounded-full bg-orange-200/20 blur-[120px]" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 w-full max-w-[1400px] mx-auto px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: -20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					className: "text-center mb-8 md:mb-12 px-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow mb-4 text-amber-700 font-bold",
							children: "✦ The Collection ✦"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-4xl md:text-5xl text-stone-900 font-extrabold",
							children: [
								"Taste the ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "italic text-orange-600",
									children: "Signature"
								}),
								" Collection"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-2xl mx-auto text-stone-600 text-sm md:text-base leading-relaxed",
							children: "Explore our most loved creations, handcrafted with premium ingredients and served with exceptional hospitality."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative h-[450px] md:h-[550px] w-full flex items-center justify-center shrink-0",
					style: { perspective: "1200px" },
					onMouseEnter: () => setIsHovered(true),
					onMouseLeave: () => setIsHovered(false),
					children: menuItems.map((item, index) => {
						const offset = (index - activeIndex + menuItems.length) % menuItems.length;
						let position = offset;
						if (offset > menuItems.length / 2) position = offset - menuItems.length;
						const isActive = position === 0;
						const x = position * (isMobile ? 120 : 180);
						const z = Math.abs(position) * -150;
						const rotateY = position * (isMobile ? -15 : -20);
						const scale = isActive ? 1.1 : .85;
						const opacity = Math.abs(position) > 2 ? 0 : 1 - Math.abs(position) * (isMobile ? .4 : .3);
						const zIndex = menuItems.length - Math.abs(position);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							drag: "x",
							dragConstraints: {
								left: 0,
								right: 0
							},
							dragElastic: .2,
							onDragEnd: handleDragEnd,
							onClick: () => {
								if (!isActive) setActiveIndex(index);
							},
							animate: {
								x,
								z,
								rotateY,
								scale,
								opacity,
								zIndex
							},
							transition: {
								type: "spring",
								stiffness: 260,
								damping: 25,
								mass: 1.2
							},
							className: `absolute w-[240px] sm:w-[280px] md:w-[360px] h-[360px] md:h-[480px] origin-center cursor-grab active:cursor-grabbing rounded-[32px] overflow-hidden ${isActive ? "shadow-[0_20px_50px_-15px_rgba(200,155,60,0.3)]" : "shadow-2xl"}`,
							style: { transformStyle: "preserve-3d" },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 bg-onyx",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
										src: item.img,
										alt: item.title,
										className: "h-full w-full object-cover transition-transform duration-[2s] ease-out",
										animate: { scale: isActive && isHovered ? 1.05 : 1 }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/95 transition-opacity duration-700" }),
								!isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-all duration-700" }),
								isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-[32px] border border-gold/40 shadow-[inset_0_0_20px_rgba(200,155,60,0.2)] pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
									className: "absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end",
									animate: {
										opacity: isActive ? 1 : .4,
										y: isActive ? 0 : 10
									},
									transition: { duration: .5 },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mb-2 md:mb-3 text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-gold",
											children: item.id.replace("-", " ")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-xl md:text-3xl text-white mb-2 drop-shadow-md",
											children: item.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `overflow-hidden transition-all duration-500 ease-out ${isActive ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs md:text-sm text-white/90 leading-relaxed mb-4 md:mb-6 drop-shadow",
												children: item.desc
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-full h-[1px] bg-gold/30 mb-4 transition-all duration-500 ${isActive ? "opacity-100" : "opacity-0"}` }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center justify-between",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] md:text-xs uppercase tracking-widest text-white/80 font-medium",
												children: item.category
											})
										})
									]
								}),
								isActive && isHovered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
									initial: {
										x: "-150%",
										skewX: -20
									},
									animate: { x: "150%" },
									transition: {
										duration: 1.5,
										ease: "easeInOut"
									},
									className: "absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
								})
							]
						}, item.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-4 md:gap-6 mt-8 relative z-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handlePrev,
							className: "h-12 w-12 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-2",
							children: menuItems.map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setActiveIndex(idx),
								className: `h-1.5 rounded-full transition-all duration-500 ${activeIndex === idx ? "w-8 bg-gold" : "w-2 bg-gold/20 hover:bg-gold/50"}`
							}, idx))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleNext,
							className: "h-12 w-12 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-5 w-5" })
						})
					]
				})
			]
		})]
	});
}
var services = [
	{
		id: "birthday",
		face: "Front",
		title: "Birthday Celebrations",
		subtitle: "Make it unforgettable",
		img: "/video/unnamed (56).webp",
		icon: "🎉",
		desc: "From intimate family dinners to grand birthday bashes, our dedicated event spaces create the perfect backdrop. Custom cakes, balloon decor, and memories that last forever.",
		capacity: "Up to 50 guests",
		cta: "/reserve"
	},
	{
		id: "dining",
		face: "Right",
		title: "Fine Dining",
		subtitle: "Culinary excellence",
		img: "/video/unnamed (5).webp",
		icon: "🍽️",
		desc: "Experience pure vegetarian culinary mastery in an atmosphere of refined elegance. Our signature dishes are crafted with passion and served with impeccable hospitality.",
		capacity: "Reservations required",
		cta: "/reserve"
	},
	{
		id: "cafe",
		face: "Back",
		title: "Premium Cafe",
		subtitle: "Artisan brews and bites",
		img: "/video/unnamed (26).webp",
		icon: "☕",
		desc: "Savour cold coffees, exotic faloodas, artisan desserts and freshly brewed teas in a relaxed environment perfect for catching up or unwinding after a meal.",
		capacity: "Walk-ins welcome",
		cta: "/order"
	},
	{
		id: "catering",
		face: "Left",
		title: "Catering Services",
		subtitle: "Castle at your venue",
		img: "/video/unnamed (29).webp",
		icon: "🍱",
		desc: "Bring the Classy Castle experience to your own venue. Our premium outdoor catering ensures your private events are as spectacular as dining in-house.",
		capacity: "100 - 1000 guests",
		cta: "/contact"
	},
	{
		id: "corporate",
		face: "Top",
		title: "Corporate Events",
		subtitle: "Elevate your meetings",
		img: "/video/unnamed (34).webp",
		icon: "🏢",
		desc: "Host impressive corporate events, board meetings to large seminars. We provide the perfect balance of professional amenities and luxury hospitality.",
		capacity: "Up to 200 guests",
		cta: "/contact"
	},
	{
		id: "private",
		face: "Bottom",
		title: "Private Parties",
		subtitle: "Your space, your rules",
		img: "/video/unnamed (8).webp",
		icon: "🎊",
		desc: "Book the entire restaurant for an exclusive private event. Whether it is an anniversary, a reunion or a social gathering, we handle everything end to end.",
		capacity: "Up to 150 guests",
		cta: "/reserve"
	}
];
function ServicesShowcase3D() {
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const [activeIndex, setActiveIndex] = (0, import_react.useState)(0);
	const containerRef = (0, import_react.useRef)(null);
	const cubeRef = (0, import_react.useRef)(null);
	const rotRef = (0, import_react.useRef)({
		x: -15,
		y: 0
	});
	const draggingRef = (0, import_react.useRef)(false);
	const applyTransform = (0, import_react.useCallback)((withTransition = false) => {
		const el = cubeRef.current;
		if (!el) return;
		el.style.transition = withTransition ? "transform 0.5s ease-out" : "none";
		el.style.transform = `rotateX(${rotRef.current.x}deg) rotateY(${rotRef.current.y}deg)`;
	}, []);
	const syncActiveFace = (0, import_react.useCallback)((y) => {
		const norm = (y % 360 + 360) % 360;
		let face = 0;
		if (norm >= 315 || norm < 45) face = 0;
		else if (norm >= 45 && norm < 135) face = 3;
		else if (norm >= 135 && norm < 225) face = 2;
		else if (norm >= 225 && norm < 315) face = 1;
		setActiveIndex((prev) => prev === face ? prev : face);
	}, []);
	(0, import_react.useEffect)(() => {
		let rafId = 0;
		let lastTime = performance.now();
		const tick = (now) => {
			const dt = Math.min(now - lastTime, 50);
			lastTime = now;
			if (!draggingRef.current) {
				rotRef.current.y += dt * .008;
				applyTransform(false);
				syncActiveFace(rotRef.current.y);
			}
			rafId = requestAnimationFrame(tick);
		};
		rafId = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(rafId);
	}, [applyTransform, syncActiveFace]);
	const handlePointerDown = (e) => {
		draggingRef.current = true;
		setDragging(true);
		const startX = e.clientX;
		const startY = e.clientY;
		const startRotY = rotRef.current.y;
		const startRotX = rotRef.current.x;
		const onMove = (ev) => {
			rotRef.current.y = startRotY + (ev.clientX - startX) * .45;
			rotRef.current.x = Math.max(-60, Math.min(30, startRotX - (ev.clientY - startY) * .3));
			applyTransform(false);
			syncActiveFace(rotRef.current.y);
		};
		const onUp = () => {
			draggingRef.current = false;
			setDragging(false);
			window.removeEventListener("pointermove", onMove);
			window.removeEventListener("pointerup", onUp);
		};
		window.addEventListener("pointermove", onMove);
		window.addEventListener("pointerup", onUp);
	};
	const rotateTo = (index) => {
		const faceRotY = [
			0,
			-90,
			180,
			90,
			0,
			0
		];
		const faceRotX = [
			0,
			0,
			0,
			0,
			-90,
			90
		];
		rotRef.current.y = faceRotY[index];
		rotRef.current.x = faceRotX[index];
		applyTransform(true);
		setActiveIndex(index);
	};
	const size = 260;
	const half = size / 2;
	const transforms = [
		`rotateY(0deg) translateZ(${half}px)`,
		`rotateY(90deg) translateZ(${half}px)`,
		`rotateY(180deg) translateZ(${half}px)`,
		`rotateY(-90deg) translateZ(${half}px)`,
		`rotateX(90deg) translateZ(${half}px)`,
		`rotateX(-90deg) translateZ(${half}px)`
	];
	const activeService = services[activeIndex];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative w-full overflow-hidden bg-[#FFF8ED] py-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,144,24,0.08)_0%,transparent_70%)] pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					y: 20
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				className: "text-center mb-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow mb-4 text-[#D99018] font-bold",
						children: "Our Services"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-4xl md:text-6xl text-[#321A0D] font-bold",
						children: ["Curated ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "italic text-[#D99018]",
							children: "Experiences"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-[#28170F]/75 max-w-xl mx-auto text-sm font-medium",
						children: "Drag to spin the cube and explore each service"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col lg:flex-row items-center gap-12 lg:gap-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-shrink-0 flex flex-col items-center gap-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							ref: containerRef,
							className: "touch-none select-none cursor-grab active:cursor-grabbing",
							style: { perspective: "1400px" },
							onPointerDown: handlePointerDown,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								ref: cubeRef,
								className: "relative will-change-transform",
								style: {
									width: size,
									height: size,
									transformStyle: "preserve-3d",
									transform: `rotateX(${rotRef.current.x}deg) rotateY(${rotRef.current.y}deg)`
								},
								children: services.map((service, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => !dragging && rotateTo(i),
									className: "absolute inset-0 overflow-hidden rounded-2xl border border-gold/30 shadow-[0_0_60px_-10px_rgba(200,155,60,0.5)]",
									style: {
										transform: transforms[i],
										backfaceVisibility: "hidden"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: service.img,
											alt: service.title,
											className: "h-full w-full object-cover",
											loading: "lazy"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute bottom-0 left-0 right-0 p-3 text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[8px] tracking-[0.3em] uppercase text-gold/80 mb-0.5",
												children: [
													service.icon,
													" ",
													service.face
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-display text-sm text-white leading-tight",
												children: service.title
											})]
										})
									]
								}, service.id))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-[0.35em] uppercase text-[#321A0D]/70 font-semibold",
							children: "Drag the cube · Tap to zoom"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2",
							children: services.map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => rotateTo(idx),
								title: s.title,
								className: `h-2 rounded-full transition-all duration-500 ${activeIndex === idx ? "w-8 bg-[#D99018]" : "w-2 bg-[#D99018]/30 hover:bg-[#D99018]/60"}`
							}, s.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 w-full max-w-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								x: 30
							},
							animate: {
								opacity: 1,
								x: 0
							},
							exit: {
								opacity: 0,
								x: -30
							},
							transition: { duration: .4 },
							className: "bg-[#FFFCF6] rounded-3xl overflow-hidden border border-[#F0DDBE] shadow-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative h-52 overflow-hidden",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: activeService.img,
										alt: activeService.title,
										className: "w-full h-full object-cover"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute bottom-4 left-5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-3xl",
											children: activeService.icon
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute bottom-4 left-16",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[#F5C16C] text-[10px] tracking-widest uppercase font-bold mb-1",
											children: activeService.subtitle
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-2xl md:text-3xl text-white font-bold",
											children: activeService.title
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[#28170F]/85 leading-relaxed text-sm mb-6",
									children: activeService.desc
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-t border-[#F0DDBE] pt-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-[#321A0D]/75 text-xs uppercase tracking-wider font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "👥" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeService.capacity })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: activeService.cta,
										className: "px-6 py-2.5 bg-[#D99018] text-white rounded-full text-xs uppercase tracking-widest font-bold hover:bg-[#b87710] transition-colors shadow-sm",
										children: "Book Now"
									})]
								})]
							})]
						}, activeService.id)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid grid-cols-3 gap-3",
						children: services.map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => rotateTo(idx),
							title: s.title,
							className: `relative overflow-hidden rounded-xl border transition-all duration-300 aspect-video ${activeIndex === idx ? "border-gold shadow-[0_0_20px_-5px_rgba(200,155,60,0.6)]" : "border-gold/15 hover:border-gold/40"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: s.img,
									alt: s.title,
									className: "w-full h-full object-cover",
									loading: "lazy"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 flex flex-col justify-end p-1.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-white leading-tight font-semibold truncate",
										children: [
											s.icon,
											" ",
											s.title
										]
									})
								}),
								activeIndex === idx && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-gold" })
							]
						}, s.id))
					})]
				})]
			})]
		})]
	});
}
var THALIS = [
	{
		src: thali_maharashtrian_default,
		alt: "Maharashtrian Special Thali"
	},
	{
		src: thali_south_indian_default,
		alt: "South Indian Special Thali"
	},
	{
		src: thali_punjabi_default,
		alt: "Royal Deluxe Veg Thali"
	}
];
function ThaliOrbitAnimation() {
	const containerRef = (0, import_react.useRef)(null);
	const plateRefs = (0, import_react.useRef)([]);
	(0, import_react.useEffect)(() => {
		const prefersReduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let angle = 0;
		let rafId = 0;
		let lastTime = performance.now();
		const updatePositions = (deg) => {
			const width = containerRef.current?.clientWidth || 800;
			const radiusX = width < 640 ? 115 : width < 1024 ? 195 : 265;
			const radiusY = width < 640 ? 75 : width < 1024 ? 120 : 155;
			THALIS.forEach((_, i) => {
				const el = plateRefs.current[i];
				if (!el) return;
				const rad = (deg + i * 120) * Math.PI / 180;
				const floatY = Math.sin(rad * 2) * 4;
				const x = Math.cos(rad) * radiusX;
				const y = Math.sin(rad) * radiusY + floatY;
				const depth = Math.sin(rad);
				const scale = .85 + depth * .15;
				const opacity = .85 + depth * .15;
				const zIndex = Math.round((depth + 1) * 10) + 5;
				el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
				el.style.opacity = opacity.toFixed(3);
				el.style.zIndex = String(zIndex);
			});
		};
		updatePositions(0);
		if (prefersReduced) return;
		const tick = (now) => {
			if (!document.hidden) {
				const dt = Math.min(now - lastTime, 50);
				angle = (angle + dt * .02) % 360;
				updatePositions(angle);
			}
			lastTime = now;
			rafId = requestAnimationFrame(tick);
		};
		rafId = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(rafId);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Signature Indian Thalis",
		className: "relative w-full overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#FFFDF9] to-[#FAF6F0] pt-10 pb-10 sm:pt-14 sm:pb-12 flex flex-col items-center justify-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0 flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[320px] w-[320px] sm:h-[460px] sm:w-[460px] rounded-full bg-amber-300/20 blur-[90px]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 12
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				transition: { duration: .45 },
				className: "relative z-10 mb-4 text-center px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#321A0D]",
					children: ["Our Special ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "italic text-[#D99018]",
						children: "Thalis"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: containerRef,
				className: "relative h-[400px] sm:h-[520px] md:h-[600px] w-full max-w-6xl flex items-center justify-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute h-[155px] w-[235px] sm:h-[245px] sm:w-[395px] md:h-[315px] md:w-[535px] rounded-full border border-amber-400/40 shadow-[0_0_50px_rgba(245,158,11,0.12)]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute h-[195px] w-[285px] sm:h-[305px] sm:w-[475px] md:h-[385px] md:w-[635px] rounded-full border border-amber-300/25" }),
					THALIS.map((thali, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: (el) => {
							plateRefs.current[i] = el;
						},
						className: "absolute will-change-transform rounded-full overflow-hidden h-40 w-40 sm:h-64 sm:w-64 md:h-72 md:w-72 ring-2 ring-amber-400/70 shadow-[0_24px_55px_-12px_rgba(120,75,20,0.38),0_0_30px_rgba(245,158,11,0.22)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: thali.src,
							alt: thali.alt,
							width: 288,
							height: 288,
							loading: "lazy",
							className: "h-full w-full object-cover"
						})
					}, thali.alt))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 12
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				transition: { duration: .5 },
				className: "relative z-10 mt-6 w-full max-w-4xl px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-t border-amber-200/70 pt-6 text-center sm:text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, {
								className: "h-4 w-4 text-emerald-600 shrink-0",
								strokeWidth: 2
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold text-stone-900",
								children: "100% Pure Veg"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-stone-500",
								children: "Pure vegetarian food"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden sm:inline-block h-6 w-[1px] bg-amber-200/80" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, {
								className: "h-4 w-4 text-amber-600 shrink-0",
								strokeWidth: 2
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold text-stone-900",
								children: "Freshly Prepared"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-stone-500",
								children: "Food prepared fresh"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden sm:inline-block h-6 w-[1px] bg-amber-200/80" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								className: "h-4 w-4 text-amber-600 shrink-0",
								strokeWidth: 2
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold text-stone-900",
								children: "Secure Payment"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-stone-500",
								children: "Safe checkout experience"
							})] })]
						})
					]
				})
			})
		]
	});
}
var todayHighlights = [
	{
		emoji: "🎉",
		text: "Birthday hall available tonight"
	},
	{
		emoji: "🍕",
		text: "Chef's signature wood-fired pizza"
	},
	{
		emoji: "☕",
		text: "Today's brew — Kashmiri saffron latte"
	},
	{
		emoji: "🎂",
		text: "Celebration package · 20% off"
	},
	{
		emoji: "🌿",
		text: "Fresh seasonal thali"
	},
	{
		emoji: "🔥",
		text: "Trending — Cheese burst manchurian"
	}
];
function HomePage() {
	const heroRef = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: heroRef,
		offset: ["start start", "end start"]
	});
	const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
	const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
	const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative overflow-hidden pb-32",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				ref: heroRef,
				className: "relative h-[100svh] min-h-[640px] w-full overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						style: {
							scale,
							y
						},
						className: "absolute inset-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: "/video/WhatsApp Video 2026-07-18 at 12.08.59 AM.mp4",
								poster: hero_interior_default,
								autoPlay: true,
								muted: true,
								loop: true,
								playsInline: true,
								preload: "metadata",
								className: "h-full w-full object-cover translate-z-0"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/85" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.6)_100%)]" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticleField, { count: 50 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						style: { opacity },
						className: "relative z-10 flex h-full flex-col items-center justify-center px-6 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									opacity: 0,
									y: 20
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									delay: .2,
									duration: 1
								},
								className: "eyebrow mb-6",
								children: "✦ Since forever · Pure Veg · Fine Dining ✦"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
								initial: {
									opacity: 0,
									y: 40
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									delay: .4,
									duration: 1.2,
									ease: [
										.2,
										.9,
										.2,
										1
									]
								},
								className: "font-display text-6xl md:text-8xl lg:text-[9rem] leading-[0.95] max-w-6xl text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]",
								children: ["Every visit begins a", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block italic text-gold-shine mt-2",
									children: "beautiful memory"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
								initial: { opacity: 0 },
								animate: { opacity: 1 },
								transition: {
									delay: 1,
									duration: 1
								},
								className: "mt-8 max-w-xl text-white/80 text-base md:text-lg drop-shadow",
								children: "Classy Castle Restaurant & Café — a cinematic sanctuary for dinner, coffee and celebrations."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: {
									opacity: 0,
									y: 20
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									delay: 1.3,
									duration: .8
								},
								className: "mt-10 flex flex-wrap items-center justify-center gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/order",
										className: "btn-gold",
										children: ["Order Food Online ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/reserve",
										className: "btn-ghost-gold",
										children: "Reserve Table"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/menu",
										className: "btn-ghost-gold",
										children: "Explore Menu"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: { opacity: 0 },
								animate: { opacity: 1 },
								transition: { delay: 2 },
								className: "mt-12 md:mt-16 text-xs tracking-[0.4em] text-white/70 uppercase flex flex-col items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-8 w-[1px] bg-gold/50 animate-pulse" }), "Scroll to enter"]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThaliOrbitAnimation, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative border-y border-gold/20 bg-onyx/60 py-6 overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-12 animate-[spin-slow_60s_linear_infinite] whitespace-nowrap will-change-transform",
					style: { animation: "none" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-16 whitespace-nowrap animate-marquee",
						children: [...todayHighlights, ...todayHighlights].map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-sm tracking-widest uppercase text-ivory/70",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xl",
									children: h.emoji
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: h.text }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gold ml-8",
									children: "✦"
								})
							]
						}, i))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
            @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
            .animate-marquee { animation: marquee 40s linear infinite; }
          ` })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuShowcase, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicesShowcase3D, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative mx-auto max-w-7xl px-6 py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "Inside the Castle",
						title: "Moments from our tables"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-16 grid grid-cols-2 md:grid-cols-4 gap-4",
						children: [
							"/video/unnamed (12).webp",
							"/video/unnamed (14).webp",
							"/video/unnamed (19).webp",
							"/video/unnamed (20).webp"
						].map((url, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								scale: .9
							},
							whileInView: {
								opacity: 1,
								scale: 1
							},
							viewport: { once: true },
							transition: { delay: i * .1 },
							className: "group relative aspect-[3/4] overflow-hidden rounded-2xl glass-panel",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: url,
								alt: "Classy Castle moment",
								className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-110",
								loading: "lazy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-onyx via-onyx/20 to-transparent opacity-70 group-hover:opacity-30 transition-opacity" })]
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/gallery",
							className: "inline-flex items-center gap-2 rounded-full border-2 border-[#D99018] bg-[#FFFCF6] px-7 py-3 text-xs font-bold uppercase tracking-widest text-[#321A0D] hover:bg-[#D99018] hover:text-white transition-colors shadow-sm",
							children: "Enter the gallery"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "relative mx-auto max-w-5xl px-6 py-24 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					transition: { duration: .5 },
					className: "relative overflow-hidden rounded-[2.5rem] border border-[#F0DDBE] bg-gradient-to-br from-[#FFFDF9] via-[#FFF8ED] to-[#F7E6C8] p-10 sm:p-14 md:p-20 shadow-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							"aria-hidden": true,
							animate: {
								opacity: [
									.35,
									.6,
									.35
								],
								scale: [
									.96,
									1.04,
									.96
								]
							},
							transition: {
								duration: 6,
								repeat: Infinity,
								ease: "easeInOut"
							},
							className: "pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D99018]/20 blur-[80px]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, {
							"aria-hidden": true,
							className: "pointer-events-none absolute -top-4 -left-4 h-28 w-28 text-[#D99018]/[0.07] -rotate-12"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, {
							"aria-hidden": true,
							className: "pointer-events-none absolute -bottom-4 -right-4 h-28 w-28 text-[#D99018]/[0.07] rotate-12"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "eyebrow mb-4 text-[#D99018] font-bold",
									children: "Reserve Your Evening"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center justify-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-tight text-[#321A0D]",
										children: [
											"Your table is ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "italic text-[#D99018]",
												children: "waiting"
											}),
											"."
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
										"aria-hidden": true,
										animate: {
											rotate: [
												0,
												12,
												-8,
												0
											],
											y: [
												0,
												-3,
												0
											]
										},
										transition: {
											duration: 4.5,
											repeat: Infinity,
											ease: "easeInOut"
										},
										className: "text-[#D99018] shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-6 w-6 sm:h-8 sm:w-8 fill-[#D99018]/30" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 text-[#28170F]/75 max-w-lg mx-auto text-sm sm:text-base leading-relaxed",
									children: "Choose your seat, tell us the occasion, and let us craft the rest."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-9 flex flex-wrap justify-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/reserve",
										className: "group relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D99018] via-[#E5A32E] to-[#D99018] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_10px_28px_-8px_rgba(217,144,24,0.6)] hover:-translate-y-0.5 transition-all duration-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Book a Table" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/contact",
										className: "group inline-flex items-center gap-2 rounded-full border-2 border-[#321A0D] bg-[#321A0D] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#FFF8ED] hover:border-[#D99018] hover:-translate-y-0.5 transition-all duration-300 shadow-md",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Visit Us" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 text-[#D99018] transition-transform duration-300 group-hover:translate-x-1" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-10 border-t border-[#D99018]/25 pt-7 grid gap-4 sm:grid-cols-3 text-left max-w-2xl mx-auto",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-center sm:justify-start gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-[#D99018] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-bold text-[#321A0D]",
												children: "Open Daily"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-[#28170F]/70",
												children: "11 AM – 11:30 PM"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-center sm:justify-start gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-4 w-4 text-[#D99018] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-bold text-[#321A0D]",
												children: "Freshly Prepared"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-[#28170F]/70",
												children: "Made with care"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-center sm:justify-start gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-4 w-4 text-[#D99018] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-bold text-[#321A0D]",
												children: "Guest Experience"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-[#28170F]/70",
												children: "Warm hospitality"
											})] })]
										})
									]
								})
							]
						})
					]
				})
			})
		]
	}) });
}
//#endregion
export { HomePage as component };
