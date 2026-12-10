import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { r as motion } from "../_libs/framer-motion.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SectionHeading-DRN4WWi4.js
var import_jsx_runtime = require_jsx_runtime();
function SectionHeading({ eyebrow, title, subtitle, center = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: center ? "text-center max-w-3xl mx-auto" : "max-w-3xl",
		children: [
			eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					y: 10
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				className: "eyebrow mb-4 text-[#D99018] font-bold",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mr-3",
						children: "✦"
					}),
					eyebrow,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-3",
						children: "✦"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.h2, {
				initial: {
					opacity: 0,
					y: 20
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				transition: { duration: .8 },
				className: "font-display text-4xl md:text-6xl font-bold leading-[1.05] text-[#321A0D]",
				children: title.split(" ").map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [i > 0 && " ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: i % 2 === 1 ? "inline-block italic text-[#D99018]" : "inline-block",
					children: w
				})] }, i))
			}),
			subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
				initial: { opacity: 0 },
				whileInView: { opacity: 1 },
				viewport: { once: true },
				transition: {
					delay: .2,
					duration: .8
				},
				className: "mt-5 text-[#28170F]/75 text-base md:text-lg leading-relaxed",
				children: subtitle
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "gold-hairline mt-8 mx-auto w-40" })
		]
	});
}
//#endregion
export { SectionHeading as t };
