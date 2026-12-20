import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart.js';

export default function Navbar() {
  const { count } = useCart();
  return (
    <header className="nav-glass sticky top-0 z-30 border-b border-white/[0.07]">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center px-4 py-3 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link to="/" className="inline-flex items-center gap-3 text-ink" aria-label="EVISU collection home">
          <img className="brand-mark" src="/evisu-trademark-clean.png" alt="EVISU" />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <Link to="/" className="text-[10px] font-bold uppercase tracking-[0.16em] text-white">Collection</Link>
          <a href="/#collection" className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45 hover:text-white">Shop</a>
        </nav>
        <nav className="flex items-center justify-end gap-2" aria-label="Account navigation">
          <Link to="/admin/login" className="btn-ghost hidden px-3.5 sm:inline-flex" aria-label="Admin log in">
            Admin
          </Link>
          <Link to="/cart" className="flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition hover:border-white/25">
            <span aria-hidden="true">Bag</span>
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1.5 text-[9px] font-black text-chalk">{count}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}