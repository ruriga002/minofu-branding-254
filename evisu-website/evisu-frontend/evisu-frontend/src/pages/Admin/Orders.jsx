import { useEffect, useState } from 'react';
import { api, money } from '../../api/client.js';

const STATUSES = ['pending_payment', 'paid', 'processing', 'out_for_delivery', 'delivered', 'cancelled'];

export default function Orders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');

  const load = () => api.get('/admin/orders').then((r) => setOrders(r.data)).catch(() => setError('Could not load orders.'));
  useEffect(() => { load(); }, []);

  const update = async (id, status) => {
    try { await api.patch(`/admin/orders/${id}/status`, { status }); load(); }
    catch { setError('Could not update that order.'); }
  };

  if (error) return <p role="alert">{error}</p>;
  if (!orders) return <p>Loading…</p>;
  if (orders.length === 0) return <p>No orders yet.</p>;

  return (
    <ul className="space-y-3">
      {orders.map((o) => (
        <li key={o.id} className="border border-ink/15 bg-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold">Order #{o.id} · {money(o.total_kes)}</p>
            <select className="input w-auto" value={o.status} onChange={(e) => update(o.id, e.target.value)}>
              {STATUSES.map((s) => <option key={s} value={s}>{s.replaceAll('_', ' ')}</option>)}
            </select>
          </div>
          <p className="mt-1 text-sm">{o.customer_name} · {o.phone}</p>
          <p className="text-sm">{o.delivery_address}</p>
        </li>
      ))}
    </ul>
  );
}