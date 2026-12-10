import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ParticleField-CZoH9Bis.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ParticleField({ count = 40, className = "" }) {
	const [particles, setParticles] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const safeCount = Math.min(count, 24);
		setParticles(Array.from({ length: safeCount }).map((_, i) => ({
			id: i,
			left: Math.random() * 100,
			size: Math.random() * 2.5 + 1.5,
			delay: Math.random() * 20,
			duration: 18 + Math.random() * 20,
			opacity: .3 + Math.random() * .5
		})));
	}, [count]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": true,
		className: `pointer-events-none absolute inset-0 overflow-hidden ${className}`,
		children: particles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute rounded-full bg-gold will-change-transform",
			style: {
				left: `${p.left}%`,
				bottom: `-10px`,
				width: `${p.size}px`,
				height: `${p.size}px`,
				opacity: p.opacity,
				animation: `dust ${p.duration}s linear ${p.delay}s infinite`
			}
		}, p.id))
	});
}
//#endregion
export { ParticleField as t };
