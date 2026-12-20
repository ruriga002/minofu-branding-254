import { useEffect, useState } from 'react';
import { imageOf } from '../api/client.js';
import { CartContext } from './cart-context.js';

function load() {
  try { return JSON.parse(localStorage.getItem('cart')) || []; } catch { return []; }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(load);

  useEffect(() => {
    try { localStorage.setItem('cart', JSON.stringify(items)); } catch { /* storage unavailable */ }
  }, [items]);

  const add = (product, size) =>
    setItems((prev) => {
      const key = `${product.id}-${size}`;
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      const variant = product.variants?.find((item) => item.size === size);
      return [...prev, { key, id: product.id, variantId: variant?.id, name: product.name, price: Number(product.price), image: imageOf(product), size, qty: 1 }];
    });

  const setQty = (key, qty) =>
    setItems((prev) => (qty < 1 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i))));

  const clear = () => setItems([]);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0);

  return <CartContext.Provider value={{ items, add, setQty, clear, count, subtotal }}>{children}</CartContext.Provider>;
}