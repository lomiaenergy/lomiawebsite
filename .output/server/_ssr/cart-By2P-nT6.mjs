import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-By2P-nT6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CartContext = (0, import_react.createContext)(null);
var STORAGE_KEY = "lomia-cart-v1";
function CartProvider({ children }) {
	const [lines, setLines] = (0, import_react.useState)([]);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			const raw = window.localStorage.getItem(STORAGE_KEY);
			if (raw) setLines(JSON.parse(raw));
		} catch {}
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
	}, [lines, ready]);
	const add = (0, import_react.useCallback)((line, quantity = 1) => {
		setLines((prev) => {
			if (prev.find((l) => l.productId === line.productId)) return prev.map((l) => l.productId === line.productId ? {
				...l,
				...line,
				quantity: Math.min(500, l.quantity + quantity)
			} : l);
			return [...prev, {
				...line,
				quantity
			}];
		});
	}, []);
	const setQuantity = (0, import_react.useCallback)((productId, quantity) => {
		setLines((prev) => quantity <= 0 ? prev.filter((l) => l.productId !== productId) : prev.map((l) => l.productId === productId ? {
			...l,
			quantity: Math.min(500, quantity)
		} : l));
	}, []);
	const remove = (0, import_react.useCallback)((productId) => setLines((prev) => prev.filter((l) => l.productId !== productId)), []);
	const clear = (0, import_react.useCallback)(() => setLines([]), []);
	const value = (0, import_react.useMemo)(() => ({
		lines,
		ready,
		count: lines.reduce((s, l) => s + l.quantity, 0),
		subtotal: lines.reduce((s, l) => s + l.quantity * l.priceKes, 0),
		add,
		setQuantity,
		remove,
		clear
	}), [
		lines,
		ready,
		add,
		setQuantity,
		remove,
		clear
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartContext.Provider, {
		value,
		children
	});
}
function useCart() {
	const ctx = (0, import_react.useContext)(CartContext);
	if (!ctx) throw new Error("useCart must be used inside CartProvider");
	return ctx;
}
//#endregion
export { useCart as n, CartProvider as t };
