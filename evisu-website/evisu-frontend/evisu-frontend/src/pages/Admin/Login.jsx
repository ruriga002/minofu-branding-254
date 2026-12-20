import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/client.js';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/admin/login', form);
      localStorage.setItem('admin_token', data.token);
      navigate('/admin');
    } catch { setError('Wrong email or password.'); }
  };

  return (
    <form onSubmit={submit} className="panel mx-auto mt-24 max-w-sm space-y-4 p-6">
      <p className="eyebrow">EVISU / Control</p>
      <h1 className="font-display text-4xl uppercase">Admin login</h1>
      <input className="input" type="email" required placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className="input" type="password" required placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button className="btn w-full">Log in</button>
    </form>
  );
}