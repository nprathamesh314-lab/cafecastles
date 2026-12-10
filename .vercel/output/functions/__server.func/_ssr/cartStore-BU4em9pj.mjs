import { o as __toESM } from "../_runtime.mjs";
import { r as require_react } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cartStore-BU4em9pj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var STORAGE_KEY_CART = "classy_castle_cart_v1";
var STORAGE_KEY_ORDERS = "classy_castle_orders_v1";
var cartState = [];
var listeners = [];
var isInitialized = false;
function initCartFromStorage() {
	if (isInitialized || typeof window === "undefined") return;
	try {
		const raw = localStorage.getItem(STORAGE_KEY_CART);
		if (raw) cartState = JSON.parse(raw);
	} catch {
		cartState = [];
	}
	isInitialized = true;
}
function notify() {
	if (typeof window !== "undefined") try {
		localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cartState));
	} catch {}
	listeners.forEach((l) => l());
}
var cartStore = {
	getCart() {
		initCartFromStorage();
		return cartState;
	},
	addItem(item) {
		initCartFromStorage();
		const customKey = item.customization ? JSON.stringify(item.customization) : "";
		const existingIndex = cartState.findIndex((c) => c.name === item.name && JSON.stringify(c.customization || {}) === customKey);
		if (existingIndex > -1) cartState[existingIndex].quantity += item.quantity;
		else {
			const id = item.name.toLowerCase().replace(/[^a-z0-9]/g, "-") + "-" + Date.now();
			cartState.push({
				...item,
				id
			});
		}
		notify();
	},
	updateQuantity(id, delta) {
		initCartFromStorage();
		const index = cartState.findIndex((c) => c.id === id);
		if (index > -1) {
			cartState[index].quantity += delta;
			if (cartState[index].quantity <= 0) cartState.splice(index, 1);
			notify();
		}
	},
	removeItem(id) {
		initCartFromStorage();
		cartState = cartState.filter((c) => c.id !== id);
		notify();
	},
	clearCart() {
		cartState = [];
		notify();
	},
	subscribe(listener) {
		listeners.push(listener);
		return () => {
			listeners = listeners.filter((l) => l !== listener);
		};
	}
};
function useCart() {
	const [items, setItems] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		initCartFromStorage();
		setItems([...cartStore.getCart()]);
		return cartStore.subscribe(() => {
			setItems([...cartStore.getCart()]);
		});
	}, []);
	return {
		items,
		totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
		subtotal: items.reduce((sum, item) => {
			let itemPrice = item.priceNum;
			if (item.customization?.extraCheese) itemPrice += 40;
			if (item.customization?.extraButter) itemPrice += 25;
			if (item.customization?.extraPaneer) itemPrice += 50;
			return sum + itemPrice * item.quantity;
		}, 0),
		addItem: cartStore.addItem,
		updateQuantity: cartStore.updateQuantity,
		removeItem: cartStore.removeItem,
		clearCart: cartStore.clearCart
	};
}
var orderStore = {
	saveOrder(order) {
		if (typeof window === "undefined") return;
		try {
			const existing = orderStore.getOrders();
			localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify([order, ...existing]));
		} catch {}
	},
	getOrders() {
		if (typeof window === "undefined") return [];
		try {
			const raw = localStorage.getItem(STORAGE_KEY_ORDERS);
			return raw ? JSON.parse(raw) : [];
		} catch {
			return [];
		}
	},
	getOrderById(id) {
		return orderStore.getOrders().find((o) => o.id === id);
	}
};
//#endregion
export { orderStore as n, useCart as r, cartStore as t };
