import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { i as AnimatePresence, r as motion } from "../_libs/framer-motion.mjs";
import { T as MapPin, d as ShoppingBag, j as House, l as Sparkles, q as Calendar, r as UtensilsCrossed, t as X, w as Menu } from "../_libs/lucide-react.mjs";
import { t as hero_interior_default } from "./hero-interior-Bg4mT5pM.mjs";
import { _ as useRouter, c as HeadContent, d as Outlet, f as lazyRouteComponent, g as useNavigate, h as Link, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as useCart } from "./cartStore-BU4em9pj.mjs";
import { t as Route$9 } from "./order-tracking._orderId-1lSLrV16.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CeH7VTQo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DNn-X_cv.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	window.__lovableReportRuntimeError?.({
		message,
		stack: error instanceof Error ? error.stack : void 0,
		filename: window.location.pathname
	});
}
var NAV_LINKS = [
	{
		to: "/",
		label: "Home",
		icon: House
	},
	{
		to: "/order",
		label: "Order",
		icon: ShoppingBag
	},
	{
		to: "/menu",
		label: "Menu",
		icon: UtensilsCrossed
	},
	{
		to: "/reserve",
		label: "Reserve",
		icon: Calendar
	},
	{
		to: "/contact",
		label: "Visit",
		icon: MapPin
	}
];
function MenuNavbar() {
	const navigate = useNavigate();
	const { totalCount } = useCart();
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	const [isMounted, setIsMounted] = (0, import_react.useState)(false);
	const [cartBounce, setCartBounce] = (0, import_react.useState)(false);
	const [sparkleBurst, setSparkleBurst] = (0, import_react.useState)(false);
	const prevCountRef = (0, import_react.useRef)(totalCount);
	(0, import_react.useEffect)(() => {
		setIsMounted(true);
		const onScroll = () => setScrolled(window.scrollY > 10);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const interval = setInterval(() => {
			setSparkleBurst(true);
			setTimeout(() => setSparkleBurst(false), 900);
		}, 9e3);
		return () => clearInterval(interval);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isMounted) {
			prevCountRef.current = totalCount;
			return;
		}
		if (totalCount !== prevCountRef.current) {
			prevCountRef.current = totalCount;
			setCartBounce(true);
			const t = setTimeout(() => setCartBounce(false), 420);
			return () => clearTimeout(t);
		}
	}, [totalCount, isMounted]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `fixed top-0 left-0 right-0 z-50 border-b border-[#F0DDBE] bg-[#FFF8ED]/95 backdrop-blur-md transition-all duration-300 ${scrolled ? "shadow-md" : "shadow-sm"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 transition-all duration-300 ${scrolled ? "py-2" : "py-3"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-3 group",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex h-10 w-10 items-center justify-center rounded-full bg-[#321A0D] text-[#D99018] font-display text-lg font-bold shadow-sm group-hover:scale-105 transition-transform duration-300",
						children: ["C", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							"aria-hidden": true,
							animate: sparkleBurst ? {
								opacity: [
									0,
									1,
									0
								],
								scale: [
									.6,
									1.15,
									.7
								],
								rotate: [
									0,
									20,
									40
								]
							} : {
								opacity: .45,
								scale: .85,
								rotate: 0
							},
							transition: {
								duration: .8,
								ease: "easeInOut"
							},
							className: "pointer-events-none absolute -top-1 -right-1 text-[#D99018]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 fill-[#D99018]" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-lg sm:text-xl font-bold leading-none text-[#321A0D]",
						children: "Classy Castle"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-0.5 text-[10px] uppercase tracking-[0.22em] text-[#D99018] font-semibold",
						children: "Restaurant & Café"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden md:flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider",
					children: NAV_LINKS.map(({ to, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to,
						activeOptions: { exact: true },
						activeProps: { className: "group relative flex items-center gap-1.5 rounded-full px-4 py-2 bg-[#D99018] text-white scale-[1.03] shadow-[0_4px_18px_rgba(217,144,24,0.42)] transition-all duration-300" },
						inactiveProps: { className: "group relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[#321A0D]/80 hover:text-[#D99018] hover:bg-[#FFFCF6] transition-colors duration-300" },
						children: ({ isActive }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-3.5 w-3.5 transition-transform duration-200 ${isActive ? "" : "group-hover:-translate-y-0.5"}` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
							!isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": true,
								className: "pointer-events-none absolute bottom-1 left-3 right-3 h-[2px] origin-left scale-x-0 rounded-full bg-[#D99018] transition-transform duration-300 group-hover:scale-x-100"
							})
						] })
					}, to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
						type: "button",
						onClick: () => navigate({ to: "/order" }),
						"aria-label": "Open Cart",
						animate: cartBounce ? {
							y: [
								0,
								-4,
								0
							],
							scale: [
								1,
								1.07,
								1
							]
						} : {
							y: 0,
							scale: 1
						},
						transition: {
							duration: .35,
							ease: "easeOut"
						},
						className: "group relative flex items-center gap-2 rounded-full border border-[#F0DDBE] bg-[#FFFCF6] px-4 py-2 text-xs font-bold text-[#321A0D] hover:border-[#D99018] transition-colors duration-300 shadow-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-4 w-4 text-[#D99018] group-hover:-translate-y-0.5 group-hover:scale-105 transition-transform duration-200" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Cart"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
								mode: "popLayout",
								children: isMounted && totalCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
									initial: {
										scale: .6,
										opacity: 0
									},
									animate: {
										scale: 1,
										opacity: 1
									},
									exit: {
										scale: .6,
										opacity: 0
									},
									transition: {
										type: "spring",
										stiffness: 360,
										damping: 20
									},
									className: "flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D99018] px-1.5 text-[11px] font-extrabold text-white",
									children: totalCount
								}, totalCount)
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setMobileOpen((v) => !v),
						"aria-label": "Toggle Menu Navigation",
						className: "md:hidden rounded-full border border-[#F0DDBE] bg-[#FFFCF6] p-2 text-[#321A0D] hover:border-[#D99018] transition",
						children: mobileOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
					})]
				})
			]
		}), mobileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "md:hidden border-t border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 flex flex-wrap gap-2",
			children: NAV_LINKS.map(({ to, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to,
				activeOptions: { exact: true },
				onClick: () => setMobileOpen(false),
				activeProps: { className: "flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#D99018] text-white shadow-sm" },
				inactiveProps: { className: "flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#FFFCF6] border border-[#F0DDBE] text-[#321A0D]" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
			}, to))
		})]
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "eyebrow mb-3",
					children: "Lost in the castle"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-7xl text-gold-shine",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-ivory/60",
					children: "This chamber doesn't exist. Perhaps a wrong turn near the kitchen."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "btn-gold",
						children: "Return to the entrance"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl text-gold-shine",
					children: "A momentary hush."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-ivory/60",
					children: "Something interrupted the service. Try again or return to the entrance."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "btn-gold",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "btn-ghost-gold",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$8 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Classy Castle — Luxury Restaurant & Café" },
			{
				name: "description",
				content: "Classy Castle Restaurant & Café — a cinematic five-star dining, café, and celebration experience. Reserve your table today."
			},
			{
				name: "author",
				content: "Classy Castle"
			},
			{
				name: "theme-color",
				content: "#0B0B0B"
			},
			{
				property: "og:title",
				content: "Classy Castle — Luxury Restaurant & Café"
			},
			{
				property: "og:description",
				content: "Every visit begins a beautiful memory. Fine dining, café, celebrations and family evenings."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:image",
				content: hero_interior_default
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: hero_interior_default
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400;1,500&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&family=Manrope:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "min-h-screen bg-background text-foreground",
			children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})]
		})]
	});
}
function RootComponent() {
	const { queryClient } = Route$8.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuNavbar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})]
	});
}
var $$splitComponentImporter$6 = () => import("./routes-DRXaaGs7.mjs");
var Route$7 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Classy Castle — Every Visit Begins a Beautiful Memory" },
		{
			name: "description",
			content: "Step into Classy Castle: a cinematic pure veg restaurant, café and celebration destination. Reserve your table today."
		},
		{
			property: "og:title",
			content: "Classy Castle — Every Visit Begins a Beautiful Memory"
		},
		{
			property: "og:description",
			content: "A luxury pure-veg dining, café and party destination. Reserve today."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./admin-6T3ukaa2.mjs");
var Route$6 = createFileRoute("/admin")({
	head: () => ({ meta: [{ title: "Staff Admin — Classy Castle" }, {
		name: "robots",
		content: "noindex, nofollow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./contact-GaIharOO.mjs");
var Route$5 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Visit Us — Classy Castle Restaurant & Café" },
		{
			name: "description",
			content: "Visit Classy Castle Restaurant & Café at Riverfront Rd, Thite Nagar, Kharadi, Pune. Directions, opening hours, and contact channels."
		},
		{
			property: "og:title",
			content: "Visit Classy Castle"
		},
		{
			property: "og:description",
			content: "Directions, hours, and how to reach us."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./gallery-CAT_cxJo.mjs");
var Route$4 = createFileRoute("/gallery")({
	head: () => ({ meta: [
		{ title: "Gallery — Moments at Classy Castle" },
		{
			name: "description",
			content: "A rotating cube of the castle's finest moments — food, ambience, celebrations."
		},
		{
			property: "og:title",
			content: "Gallery — Classy Castle"
		},
		{
			property: "og:description",
			content: "Enter our cinematic photo cube."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./menu-QAaMuvOO.mjs");
var Route$3 = createFileRoute("/menu")({
	head: () => ({ meta: [
		{ title: "Full Pure-Veg Menu — Classy Castle Restaurant & Café" },
		{
			name: "description",
			content: "Explore the complete Classy Castle menu — South Indian, Pav Bhaji, Punjabi Curries, Chinese, Thalis, Chaat, Pizzas, Mocktails, and Desserts. 100% Pure Veg."
		},
		{
			property: "og:title",
			content: "Full Pure-Veg Menu — Classy Castle"
		},
		{
			property: "og:description",
			content: "Complete 250+ pure veg dishes menu across all categories."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./order-DvxqNox1.mjs");
var Route$2 = createFileRoute("/order")({
	head: () => ({ meta: [
		{ title: "Order Food Online — Classy Castle Restaurant & Café" },
		{
			name: "description",
			content: "Order delicious 100% Pure Veg food online for Delivery, Takeaway, or Dine-In from Classy Castle. Fast, fresh & royal."
		},
		{
			property: "og:title",
			content: "Order Food Online — Classy Castle"
		},
		{
			property: "og:description",
			content: "Swiggy-fast pure-veg online ordering with live tracking."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./reserve-BXY9oyfG.mjs");
var Route$1 = createFileRoute("/reserve")({
	head: () => ({ meta: [
		{ title: "Reserve a Table — Classy Castle Restaurant & Café" },
		{
			name: "description",
			content: "Book your dining experience at Classy Castle, Kharadi, Pune. Pure veg fine dining, celebrations, and café."
		},
		{
			property: "og:title",
			content: "Reserve a Table — Classy Castle"
		},
		{
			property: "og:description",
			content: "Make every occasion special at Classy Castle."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var BASE_URL = "";
var Route = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async () => {
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[
		{
			path: "/",
			priority: "1.0"
		},
		{
			path: "/order",
			priority: "0.9"
		},
		{
			path: "/menu",
			priority: "0.9"
		},
		{
			path: "/gallery",
			priority: "0.7"
		},
		{
			path: "/reserve",
			priority: "0.9"
		},
		{
			path: "/contact",
			priority: "0.7"
		}
	].map((e) => `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`).join("\n")}\n</urlset>`;
	return new Response(xml, { headers: {
		"Content-Type": "application/xml",
		"Cache-Control": "public, max-age=3600"
	} });
} } } });
var rootRouteChildren = {
	IndexRoute: Route$7.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$8
	}),
	AdminRoute: Route$6.update({
		id: "/admin",
		path: "/admin",
		getParentRoute: () => Route$8
	}),
	ContactRoute: Route$5.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$8
	}),
	GalleryRoute: Route$4.update({
		id: "/gallery",
		path: "/gallery",
		getParentRoute: () => Route$8
	}),
	MenuRoute: Route$3.update({
		id: "/menu",
		path: "/menu",
		getParentRoute: () => Route$8
	}),
	OrderRoute: Route$2.update({
		id: "/order",
		path: "/order",
		getParentRoute: () => Route$8
	}),
	ReserveRoute: Route$1.update({
		id: "/reserve",
		path: "/reserve",
		getParentRoute: () => Route$8
	}),
	SitemapDotxmlRoute: Route.update({
		id: "/sitemap.xml",
		path: "/sitemap.xml",
		getParentRoute: () => Route$8
	}),
	OrderTrackingOrderIdRoute: Route$9.update({
		id: "/order-tracking/$orderId",
		path: "/order-tracking/$orderId",
		getParentRoute: () => Route$8
	})
};
var routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
if (typeof window !== "undefined") {
	const originalWarn = console.warn;
	console.warn = (...args) => {
		if (typeof args[0] === "string" && (args[0].includes("THREE.Clock: This module has been deprecated") || args[0].includes("PCFSoftShadowMap has been deprecated"))) return;
		originalWarn(...args);
	};
}
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
