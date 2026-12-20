import { useEffect, useState } from 'react';
import { api, BRAND, imageOf } from '../api/client.js';
import ProductCard from '../components/ProductCard.jsx';

const SHOP_CATEGORIES = [
  'Shoes',
  'Jackets',
  'Tshirts',
  'Smoke accessories',
  'Pants',
  'Hats',
  'Jewellery',
];

const CATEGORY_MATCHES = {
  Shoes: ['shoe', 'shoes'],
  Jackets: ['jacket', 'jackets'],
  Tshirts: ['tee', 'tees', 'tshirt', 'tshirts'],
  'Smoke accessories': ['smokeaccessory', 'smokeaccessories', 'smokingaccessory', 'smokingaccessories'],
  Pants: ['pant', 'pants', 'trouser', 'trousers'],
  Hats: ['hat', 'hats', 'cap', 'caps'],
  Jewellery: ['jewellery', 'jewelleries', 'jewelry', 'jewelries'],
};

const normalizeCategory = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');

export default function Shop() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    api.get('/products').then((r) => setProducts(r.data)).catch(() => setError('Could not load the shop. Check your connection and refresh.'));
  }, []);

  if (error) return <p>{error}</p>;
  if (!products) return <p>Loading…</p>;

  const customCategories = [...new Set(products.map((p) => p.category).filter(Boolean))]
    .filter((productCategory) => !SHOP_CATEGORIES.some((shopCategory) =>
      CATEGORY_MATCHES[shopCategory].includes(normalizeCategory(productCategory))));
  const categories = ['All', ...SHOP_CATEGORIES, ...customCategories];
  const selectedCategoryMatches = CATEGORY_MATCHES[category];
  const shown = category === 'All' ? products : products.filter((p) => (
    selectedCategoryMatches
      ? selectedCategoryMatches.includes(normalizeCategory(p.category))
      : normalizeCategory(p.category) === normalizeCategory(category)
  ));
  const heroImage = products.length > 0 ? imageOf(products[0]) : '';

  return (
    <>
      <section className="mb-12 grid min-h-[560px] overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[#0d0f10] lg:grid-cols-[.78fr_1.22fr]">
        <div className="relative z-10 flex flex-col justify-between p-6 sm:p-9 lg:p-12">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.26em] text-white/55"><span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-[9px] text-white">01</span>{BRAND} / New form</p>
          </div>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#bfc5c9]">Drop 2026</p>
            <h1 className="max-w-xl font-display text-[3.6rem] uppercase leading-[0.82] tracking-[-0.035em] sm:text-[5.2rem] lg:text-[6.2rem]">Cut<br />above.</h1>
            <p className="mt-7 max-w-sm text-sm leading-6 text-white/55">A sharper uniform for movement, detail and everyday motion.</p>
            <a href="#collection" className="mt-8 inline-flex items-center gap-8 rounded-full border border-white/20 bg-white px-5 py-3.5 text-[11px] font-black uppercase tracking-[0.12em] text-chalk transition hover:bg-[#cbd1d5]">
              Explore drop <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="relative min-h-[360px] overflow-hidden border-t border-white/[0.07] lg:min-h-full lg:border-l lg:border-t-0">
          {heroImage && <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover grayscale-[15%]" />}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-white/[0.03]" />
          <div className="absolute right-5 top-5 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] backdrop-blur-md">Limited series</div>
        </div>
      </section>

      <section id="collection" className="scroll-mt-24">
        <div className="mb-7 border-b border-white/[0.08] pb-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">01 — Curated pieces</p>
              <h2 className="font-display text-4xl uppercase tracking-[0.01em] sm:text-5xl">Shop the line</h2>
            </div>
            <span className="hidden text-xs font-bold text-white/35 sm:inline">{String(shown.length).padStart(2, '0')} items</span>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-[180px_minmax(0,1fr)]">
          <aside className="md:sticky md:top-24 md:h-fit">
            <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">Filter / Collection</p>
            <div className="category-track flex gap-2 overflow-x-auto md:flex-col">
              {categories.map((c, index) => (
                <button key={c} onClick={() => setCategory(c)} aria-pressed={c === category}
                  className={`flex shrink-0 items-center justify-between rounded-lg border px-3 py-2.5 text-left text-[11px] font-bold uppercase tracking-[0.1em] transition md:w-full ${c === category ? 'border-white/25 bg-white/[0.09] text-white' : 'border-transparent text-white/40 hover:text-white'}`}>
                  <span>{c}</span><span className="text-[9px] text-white/30">{String(index + 1).padStart(2, '0')}</span>
                </button>
              ))}
            </div>
          </aside>
          {shown.length === 0 ? (
            <p className="panel p-6 text-ink/70">Nothing here yet. Check back soon.</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>
    </>
  );
}