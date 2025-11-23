import axios from 'axios';

const API_URL = 'http://localhost:8080'; // Or /api if using proxy

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

export const login = (username, password) => api.post('/users/login', { username, password });
export const signup = (username, password) => api.post('/users', { username, password });
export const getItems = () => api.get('/items');
export const addToCart = (itemId) => api.post('/carts', { item_id: itemId });
export const createOrder = (cartId) => api.post('/orders', { cart_id: cartId });
export const getCarts = () => api.get('/carts');
export const getOrders = () => api.get('/orders'); // This gets all orders. 


export default api;

