import axios from 'axios';

export const BRAND = 'Evisu';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const money = (n) => `KES ${Number(n || 0).toLocaleString()}`;
export const imageOf = (p) => p.image_url || p.images?.[0] || '';
export const sizesOf = (p) =>
  Array.isArray(p.sizes) ? p.sizes : String(p.sizes || '').split(',').map((s) => s.trim()).filter(Boolean);

// The backend owns order pricing and starts M-Pesa payment as part of POST /orders.
// Admin product and order-management routes are protected by the Bearer token above.
