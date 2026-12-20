import { useEffect, useState } from 'react';
import { api, money } from '../../api/client.js';

const EMPTY = { name: '', price: '', category: '', sizes: '', stock: '', description: '' };

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = () => api.get('/products').then((r) => setProducts(r.data));
  useEffect(() => { load(); }, []);

  const edit = (p) => {
    setEditing(p.id);
    setForm({ name: p.name, price: p.price, category: p.category || '', stock: p.stock ?? '', description: p.description || '',
      sizes: Array.isArray(p.sizes) ? p.sizes.join(', ') : p.sizes || '' });
    window.scrollTo({ top: 0 });
  };

  const reset = () => { setEditing(null); setForm(EMPTY); setFile(null); };

  const save = async (e) => {
    e.preventDefault(); setError('');
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    if (file) data.append('image', file);
    try {
      if (editing) await api.put(`/admin/products/${editing}`, data); else await api.post('/admin/products', data);
      reset(); load();
    } catch { setError('Could not save this product. Check the fields and try again.'); }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try { await api.delete(`/admin/products/${id}`); load(); }
    catch { setError('Could not delete this product.'); }
  };

  const field = (k, label, props = {}) => (
    <label className="block text-sm">{label}
      <input className="input mt-1" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} {...props} />
    </label>
  );

  return (
    <>
      <form onSubmit={save} className="mb-8 grid gap-3 border border-ink/15 bg-surface p-4 sm:grid-cols-2">
        <h2 className="text-xl font-bold sm:col-span-2">{editing ? 'Edit product' : 'Add product'}</h2>
        {field('name', 'Name', { required: true })}
        {field('price', 'Price (KES)', { required: true, type: 'number', min: 0 })}
        {field('category', 'Category')}
        {field('stock', 'Stock', { type: 'number', min: 0 })}
        {field('sizes', 'Sizes (comma separated)', { placeholder: 'S, M, L' })}
        <label className="block text-sm">Photo
          <input className="input mt-1" type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
        </label>
        <label className="block text-sm sm:col-span-2">Description
          <textarea className="input mt-1" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </label>
        {error && <p role="alert" className="text-red-700 sm:col-span-2">{error}</p>}
        <div className="flex gap-2 sm:col-span-2">
          <button className="btn">{editing ? 'Save changes' : 'Add product'}</button>
          {editing && <button type="button" className="btn-ghost" onClick={reset}>Cancel</button>}
        </div>
      </form>

      <ul className="divide-y divide-ink/10">
        {products.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-3 py-3">
            <span>{p.name} · {money(p.price)} · {p.stock ?? '–'} in stock</span>
            <span className="flex gap-2">
              <button className="btn-ghost" onClick={() => edit(p)}>Edit</button>
              <button className="btn-ghost" onClick={() => remove(p.id)}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}