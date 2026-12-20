import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart.js';
import { money } from '../api/client.js';

export default function Cart() {
  const { items, setQty, subtotal } = useCart();

  if (items.length === 0)
    return (
      <div className="mx-auto max-w-xl">
        <div className="panel p-10 text-center">
          <p className="eyebrow mb-4">Shopping bag</p>
          <p className="text-3xl font-bold tracking-tight text-ink">Your cart is empty.</p>
          <p className="mt-3 text-ink/70">Looks like you haven’t added anything yet. Start with our bestsellers.</p>
          <Link to="/" className="btn mt-6">Browse the shop</Link>
        </div>
      </div>
    );

  return (
    <>
      <div className="mb-7 flex items-end justify-between gap-3">
        <div>
          <p className="eyebrow mb-3">Shopping bag</p>
          <h1 className="font-display text-4xl uppercase tracking-[0.02em] sm:text-5xl">Your bag</h1>
        </div>
        <Link to="/" className="text-xs font-bold uppercase tracking-[0.12em] text-white/50 underline underline-offset-4">Continue shopping</Link>
      </div>

      <ul className="space-y-4">
        {items.map((i) => (
          <li key={i.key} className="panel flex gap-3 p-3 sm:p-4">
            <img src={i.image} alt={i.name} className="h-28 w-24 rounded-xl bg-wash/20 object-cover sm:h-32 sm:w-28" />
            <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="font-semibold text-ink">{i.name}</p>
                <p className="text-sm text-ink/70">Size {i.size}</p>
                <div className="mt-2 flex items-center gap-3">
                  <button className="btn-ghost h-9 w-9 px-0" aria-label="Decrease quantity" onClick={() => setQty(i.key, i.qty - 1)}>−</button>
                  <span className="min-w-5 text-center font-medium">{i.qty}</span>
                  <button className="btn-ghost h-9 w-9 px-0" aria-label="Increase quantity" onClick={() => setQty(i.key, i.qty + 1)}>+</button>
                  <button className="ml-2 text-sm font-medium underline" onClick={() => setQty(i.key, 0)}>Remove</button>
                </div>
              </div>
              <p className="text-lg font-semibold">{money(i.price * i.qty)}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="panel mt-6 flex items-center justify-between gap-3 p-4 md:mt-8">
        <p className="text-lg text-ink/80">Subtotal <strong className="text-ink">{money(subtotal)}</strong></p>
        <Link to="/checkout" className="btn">Checkout</Link>
      </div>
    </>
  );
}