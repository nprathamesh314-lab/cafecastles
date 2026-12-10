import { f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/order-tracking._orderId-1lSLrV16.js
var $$splitComponentImporter = () => import("./order-tracking._orderId-Cf9CoXmQ.mjs");
var Route = createFileRoute("/order-tracking/$orderId")({
	head: ({ params }) => ({ meta: [{ title: `Live Order Tracking #${params.orderId} — Classy Castle` }, {
		name: "description",
		content: `Track your Classy Castle food order #${params.orderId} in real-time.`
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
