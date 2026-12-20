import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, money } from '../api/client.js';
import { useCart } from '../context/useCart.js';

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', address: '' });
  const [fee, setFee] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (items.length === 0) return <div className="panel mx-auto max-w-lg p-8 text-center"><p className="text-xl font-semibold">Your cart is empty.</p><Link to="/" className="mt-4 inline-block underline">Browse the shop</Link></div>;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const getQuote = async () => {
    if (form.address.trim().length < 5) return;
    try { setFee((await api.post('/delivery/quote', { address: form.address })).data.fee); }
    catch { setFee(null); }
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      const { data: order } = await api.post('/orders', {
        customer: form,
        items: items.map((i) => ({ variantId: i.variantId, quantity: i.qty })),
      });
      clear();
      navigate(`/order/${order.orderId}`);
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || 'Something went wrong. Please check your details and try again.');
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg">
      <p className="eyebrow mb-3">Secure checkout</p>
      <form onSubmit={submit} className="panel space-y-5 p-5 sm:p-7">
        <h1 className="font-display text-4xl uppercase tracking-[0.02em]">Checkout</h1>
        <label className="block">Full name
          <input className="input mt-1" required value={form.name} onChange={set('name')} autoComplete="name" />
        </label>
        <label className="block">M-Pesa phone number
          <input className="input mt-1" required inputMode="tel" placeholder="2547XXXXXXXX" pattern="(254|0)[0-9]{9}"
            value={form.phone} onChange={set('phone')} autoComplete="tel" />
        </label>
        <label className="block">Delivery address
          <textarea className="input mt-1" required rows={3} value={form.address} onChange={set('address')} onBlur={getQuote} />
        </label>

        <div className="stitch space-y-2 bg-chalk/80 p-3">
          <p className="flex justify-between"><span>Items</span><span>{money(subtotal)}</span></p>
          <p className="flex justify-between"><span>Bolt delivery</span><span>{fee == null ? 'Calculated after you enter your address' : money(fee)}</span></p>
          <p className="flex justify-between font-bold"><span>Total</span><span>{money(subtotal + (fee || 0))}</span></p>
        </div>

        {error && <p role="alert" className="text-red-700">{error}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? 'Sending M-Pesa request…' : 'Pay with M-Pesa'}</button>
        <p className="text-sm text-ink/70">You will get a prompt on your phone to enter your M-Pesa PIN.</p>
      </form>
    </div>
  );
}