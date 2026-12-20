import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, imageOf, money, sizesOf } from '../api/client.js';
import { useCart } from '../context/useCart.js';

export default function Product() {
  const { id } = useParams();
  const { add } = useCart();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');
  const [size, setSize] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    api.get(`/products/${id}`).then((r) => setProduct(r.data)).catch(() => setError('We could not find this item.'));
  }, [id]);

  if (error) return <p>{error} <Link to="/" className="underline">Back to shop</Link></p>;
  if (!product) return <p>Loading…</p>;

  const sizes = sizesOf(product);
  const soldOut = product.stock === 0;
  const needsSize = sizes.length > 0 && !size;

  const addToCart = () => { add(product, size || 'One size'); setAdded(true); };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,.85fr)]">
      <div className="flex min-h-[420px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#ece9e4] p-2 sm:min-h-[560px] lg:h-[720px]">
        <img src={imageOf(product)} alt={product.name} className="h-full max-h-[704px] w-full object-contain" />
      </div>
      <div className="panel h-fit p-5 sm:p-7 lg:sticky lg:top-24">
        <Link to="/" className="mb-6 inline-flex text-xs font-bold uppercase tracking-[0.14em] text-white/45 hover:text-white">← Back to collection</Link>
        <p className="eyebrow">{product.category || 'EVISU essentials'}</p>
        <h1 className="mt-4 font-display text-4xl uppercase leading-none tracking-[0.02em] sm:text-5xl">{product.name}</h1>
        <p className="mt-4 text-xl font-bold text-white">{money(product.price)}</p>
        {product.description && <p className="mt-5 border-t border-white/[0.07] pt-5 text-sm leading-7 text-white/60">{product.description}</p>}

        {sizes.length > 0 && (
          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between"><p className="text-xs font-bold uppercase tracking-[0.14em]">Select size</p>{size && <p className="text-xs text-white/50">{size}</p>}</div>
            <div className="grid grid-cols-4 gap-2">
              {sizes.map((s) => (
                <button key={s} onClick={() => { setSize(s); setAdded(false); }}
                  className={`rounded-xl border px-3 py-3 text-sm font-bold transition ${s === size ? 'border-white bg-white text-chalk' : 'border-white/10 bg-white/[0.035] text-white/75 hover:border-white/30'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <button className="btn mt-7 w-full" disabled={soldOut || needsSize} onClick={addToCart}>
          {soldOut ? 'Sold out' : needsSize ? 'Choose a size' : 'Add to bag'}
        </button>
        {added && <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/75">Added to bag. <Link to="/cart" className="font-bold text-white underline underline-offset-4">View bag</Link></p>}
      </div>
    </div>
  );
}