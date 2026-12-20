import { Link } from 'react-router-dom';
import { imageOf, money } from '../api/client.js';

export default function ProductCard({ product }) {
  const soldOut = product.stock === 0;
  return (
    <Link to={`/product/${product.id}`} className="product-card group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e6e1]">
        <img src={imageOf(product)} alt={product.name} loading="lazy" className="h-full w-full object-contain p-1 grayscale-[8%]" />
        {soldOut && <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-chalk">Sold out</span>}
        <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/45 text-sm font-black text-white backdrop-blur-md transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true">↗</span>
      </div>
      <div className="flex items-start justify-between gap-3 px-1 py-3">
        <div className="min-w-0">
          <p className="mb-1 text-[8px] font-bold uppercase tracking-[0.18em] text-white/35">EV / {product.category || 'Essential'}</p>
          <h3 className="truncate text-sm font-bold uppercase tracking-[0.02em] text-ink sm:text-[15px]">{product.name}</h3>
        </div>
        <span className="shrink-0 text-xs font-bold text-white/70 sm:text-sm">{money(product.price)}</span>
      </div>
    </Link>
  );
}