import { Link, Navigate, Outlet, useNavigate } from 'react-router-dom';

export default function RequireAdmin() {
  const navigate = useNavigate();
  if (!localStorage.getItem('admin_token')) return <Navigate to="/admin/login" replace />;
  const logout = () => { localStorage.removeItem('admin_token'); navigate('/admin/login'); };
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <nav className="mb-7 flex items-center gap-2 rounded-2xl border border-white/[0.07] bg-surface p-2">
        <Link to="/" className="mr-1" aria-label="Back to store"><img className="brand-mark" src="/evisu-trademark-clean.png" alt="EVISU" /></Link>
        <Link to="/admin" className="font-bold">Orders</Link>
        <Link to="/admin/products" className="font-bold">Products</Link>
        <Link to="/admin/chats" className="font-bold">Chats</Link>
        <button onClick={logout} className="btn-ghost ml-auto">Log out</button>
      </nav>
      <Outlet />
    </div>
  );
}