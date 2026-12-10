import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { i as AnimatePresence, r as motion } from "../_libs/framer-motion.mjs";
import { t as PageTransition } from "./PageTransition-BbNSGeUr.mjs";
import { t as signature_dish_default } from "./signature-dish-utzJL-re.mjs";
import { t as X } from "../_libs/lucide-react.mjs";
import { t as hero_interior_default } from "./hero-interior-Bg4mT5pM.mjs";
import { n as events_default, t as coffee_default } from "./coffee-4b9TjPga.mjs";
import { t as ParticleField } from "./ParticleField-CZoH9Bis.mjs";
import { t as SectionHeading } from "./SectionHeading-DRN4WWi4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-CAT_cxJo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var storefront_asset_default = {
	version: 1,
	asset_id: "b15a3fd0-6bfa-4734-a122-1880ba6e4e5e",
	project_id: "d4ea07df-b802-4ce5-8ec0-6a391e52b4fe",
	url: "/video/unnamed (48).webp",
	original_filename: "storefront.webp",
	content_type: "image/webp"
};
var kebab_asset_default = {
	version: 1,
	url: "/video/unnamed (2).webp",
	original_filename: "kebab.webp",
	content_type: "image/webp"
};
var manchurian_asset_default = {
	version: 1,
	url: "/video/unnamed (3).webp",
	original_filename: "manchurian.webp",
	content_type: "image/webp"
};
var cheese_bhel_asset_default = {
	version: 1,
	url: "/video/unnamed (5).webp",
	original_filename: "cheese-bhel.webp",
	content_type: "image/webp"
};
var faces = [
	{
		img: hero_interior_default,
		label: "The Dining Hall"
	},
	{
		img: signature_dish_default,
		label: "Signature Pizza"
	},
	{
		img: coffee_default,
		label: "Saffron Latte"
	},
	{
		img: events_default,
		label: "Celebrations"
	},
	{
		img: kebab_asset_default.url,
		label: "Hara Bhara"
	},
	{
		img: manchurian_asset_default.url,
		label: "Cheese Manchurian"
	}
];
var grid = [
	storefront_asset_default.url,
	hero_interior_default,
	kebab_asset_default.url,
	manchurian_asset_default.url,
	cheese_bhel_asset_default.url,
	signature_dish_default,
	coffee_default,
	events_default
];
function GalleryPage() {
	const [rotY, setRotY] = (0, import_react.useState)(0);
	const [rotX, setRotX] = (0, import_react.useState)(-15);
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const [lightbox, setLightbox] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (dragging) return;
		const id = setInterval(() => setRotY((r) => r + .35), 40);
		return () => clearInterval(id);
	}, [dragging]);
	const onPointerDown = (e) => {
		setDragging(true);
		const startX = e.clientX;
		const startY = e.clientY;
		const startRotY = rotY;
		const startRotX = rotX;
		const onMove = (ev) => {
			setRotY(startRotY + (ev.clientX - startX) * .4);
			setRotX(Math.max(-60, Math.min(30, startRotX - (ev.clientY - startY) * .3)));
		};
		const onUp = () => {
			setDragging(false);
			window.removeEventListener("pointermove", onMove);
			window.removeEventListener("pointerup", onUp);
		};
		window.addEventListener("pointermove", onMove);
		window.addEventListener("pointerup", onUp);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative min-h-screen pb-40 pt-32",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticleField, { count: 30 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "Interactive Cube",
						title: "The Classy Castle Gallery",
						subtitle: "Drag to rotate. Tap a face to zoom into the memory."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-16 flex justify-center touch-none select-none",
						style: { perspective: "1400px" },
						onPointerDown,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative",
							style: {
								width: size,
								height: size,
								transformStyle: "preserve-3d",
								transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
								transition: dragging ? "none" : "transform 0.4s ease-out"
							},
							children: faces.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => !dragging && setLightbox(f.img),
								className: "absolute inset-0 overflow-hidden rounded-2xl border border-gold/30 shadow-[0_0_60px_-10px_var(--gold)]",
								style: {
									transform: transforms[i],
									backfaceVisibility: "hidden"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: f.img,
										alt: f.label,
										className: "h-full w-full object-cover",
										loading: "lazy"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-onyx/80 to-transparent" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute bottom-3 left-3 right-3 text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[9px] tracking-[0.3em] uppercase text-gold/80",
											children: ["Face 0", i + 1]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-lg text-ivory",
											children: f.label
										})]
									})
								]
							}, i))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 text-center text-[10px] tracking-[0.4em] uppercase text-ivory/40",
						children: "Drag the cube · Tap to zoom"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-24",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
							eyebrow: "Full Album",
							title: "Every corner, every plate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-14 columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]",
							children: grid.map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
								initial: {
									opacity: 0,
									y: 30
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: { once: true },
								transition: { delay: i * .05 },
								onClick: () => setLightbox(src),
								className: "group mb-4 block w-full overflow-hidden rounded-2xl glass-panel break-inside-avoid",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src,
									alt: `Classy Castle ${i + 1}`,
									className: "w-full transition-transform duration-700 group-hover:scale-110",
									loading: "lazy"
								})
							}, i))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: lightbox && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				className: "fixed inset-0 z-[90] flex items-center justify-center bg-onyx/95 p-4 backdrop-blur-xl",
				onClick: () => setLightbox(null),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
					initial: {
						scale: .85,
						filter: "blur(20px)"
					},
					animate: {
						scale: 1,
						filter: "blur(0px)"
					},
					exit: {
						scale: .9,
						opacity: 0
					},
					src: lightbox,
					alt: "Fullscreen",
					className: "max-h-[85vh] max-w-[92vw] rounded-2xl shadow-[0_40px_100px_-20px_var(--gold)]"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setLightbox(null),
					className: "absolute right-6 top-6 rounded-full glass-panel p-3 text-ivory hover:text-gold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				})]
			}) })
		]
	}) });
}
//#endregion
export { GalleryPage as component };
