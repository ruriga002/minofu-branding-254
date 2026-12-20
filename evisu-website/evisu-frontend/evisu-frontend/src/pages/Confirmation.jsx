import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, money } from '../api/client.js';

const LABELS = {
  pending_payment: 'Waiting for your M-Pesa payment. Enter your PIN on your phone.',
  paid: 'Payment received. We are preparing your order.',
  processing: 'Your order is being prepared.',
  out_for_delivery: 'Your order is on its way with Bolt.',
  delivered: 'Delivered. Enjoy!',
  cancelled: 'This order was cancelled.',
};

export default function Confirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let timer;
    const poll = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
        if (data.status === 'pending_payment') timer = setTimeout(poll, 5000);
      } catch { setError('We could not load this order.'); }
    };
    poll();
    return () => clearTimeout(timer);
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!order) return <p>Loading…</p>;

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-3xl font-bold tracking-tight">Order #{order.id}</h1>
      <p className="stitch mt-4 p-4">{LABELS[order.status] || order.status}</p>
      <p className="mt-4">Total: {money(order.total_kes)}</p>
      <Link to="/" className="btn mt-6">Keep shopping</Link>
    </div>
  );
}