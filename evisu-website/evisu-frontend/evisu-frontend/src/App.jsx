import { Routes, Route, Outlet } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import Navbar from './components/Navbar.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import Cart from './pages/cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Confirmation from './pages/Confirmation.jsx';
import RequireAdmin from './pages/Admin/RequireAdmin.jsx';
import AdminLogin from './pages/Admin/Login.jsx';
import AdminOrders from './pages/Admin/Orders.jsx';
import AdminProducts from './pages/Admin/Products.jsx';
import AdminChats from './pages/Admin/Chats.jsx';
import ChatWidget from './components/ChatWidget.jsx';

function Shell() {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <Outlet />
      </main>
      <ChatWidget />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<Shop />} />
          <Route path="product/:id" element={<Product />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="order/:id" element={<Confirmation />} />
        </Route>
        <Route path="admin/login" element={<AdminLogin />} />
        <Route path="admin" element={<RequireAdmin />}>
          <Route index element={<AdminOrders />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="chats" element={<AdminChats />} />
        </Route>
      </Routes>
    </CartProvider>
  );
}