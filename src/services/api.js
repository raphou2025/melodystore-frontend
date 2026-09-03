// import axios from 'axios';

// // API base URL
// const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// // Create axios instance
// const api = axios.create({
//   baseURL: API_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Add token to every request
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // ============ AUTH APIs ============
// export const authAPI = {
//   login: (email, password) => api.post('/auth/login', { email, password }),
//   register: (userData) => api.post('/auth/register', userData),
//   getProfile: () => api.get('/auth/me'),
//   logout: () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//   }
// };

// // ============ PRODUCT APIs ============
// export const productAPI = {
//   getAll: (params) => api.get('/products', { params }),
//   getById: (id) => api.get(`/products/${id}`),
//   getByCategory: (categoryId) => api.get(`/products?category=${categoryId}`),
// };

// // ============ CATEGORY APIs ============
// export const categoryAPI = {
//   getAll: () => api.get('/categories'),
// };

// export default api;

import axios from 'axios';

// API base URL - connects to your backend
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Request interceptor - adds token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handles errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized - redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============ AUTH APIs ============
export const authAPI = {
  // Login user
  login: (email, password) => api.post('/auth/login', { email, password }),
  
  // Register new user
  register: (userData) => api.post('/auth/register', userData),
  
  // Get current user profile
  getProfile: () => api.get('/auth/me'),
  
  // Logout user
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

// ============ PRODUCT APIs ============
export const productAPI = {
  // Get all products with optional filters
  getAll: (params = {}) => api.get('/products', { params }),
  
  // Get single product by ID
  getById: (id) => api.get(`/products/${id}`),
  
  // Get products by category
  getByCategory: (categoryId) => api.get(`/products?category=${categoryId}`),
  
  // Search products
  search: (query) => api.get(`/products?search=${query}`),
};

// ============ CATEGORY APIs ============
export const categoryAPI = {
  // Get all categories
  getAll: () => api.get('/categories'),
  
  // Get single category by ID
  getById: (id) => api.get(`/categories/${id}`),
};

export default api;