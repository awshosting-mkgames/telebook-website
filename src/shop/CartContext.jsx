import React, { createContext, useContext, useEffect, useState } from "react";
import { findProduct, SHIPPING, MAX_QTY } from "./products.js";

const KEY = "tb-shop-cart";
const CartContext = createContext(null);

// localStorage me purana/bigda data ho to bhi shop na toote
const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {};
    return Object.fromEntries(
      Object.entries(saved).filter(([id, q]) => findProduct(id) && Number.isInteger(q) && q >= 1 && q <= MAX_QTY)
    );
  } catch {
    return {};
  }
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(load); // { productId: qty }

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(cart));
  }, [cart]);

  const setQty = (id, qty) =>
    setCart((c) => {
      const next = { ...c };
      if (qty < 1) delete next[id];
      else next[id] = Math.min(qty, MAX_QTY);
      return next;
    });

  const add = (id, qty = 1) =>
    setCart((c) => ({ ...c, [id]: Math.min((c[id] || 0) + qty, MAX_QTY) }));

  const clear = () => setCart({});

  const lines = Object.entries(cart).map(([id, qty]) => ({ ...findProduct(id), qty }));
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
  const shipping = !lines.length || subtotal >= SHIPPING.freeAbove ? 0 : SHIPPING.fee;

  return (
    <CartContext.Provider value={{ lines, count, subtotal, shipping, total: subtotal + shipping, add, setQty, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
