import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { r as motion } from "../_libs/framer-motion.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PageTransition-BbNSGeUr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PageTransition({ children }) {
	(0, import_react.useEffect)(() => {
		if (typeof window !== "undefined") window.scrollTo({
			top: 0,
			left: 0,
			behavior: "instant"
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: {
			duration: .35,
			ease: "easeOut"
		},
		className: "w-full min-h-screen",
		children
	});
}
//#endregion
export { PageTransition as t };
