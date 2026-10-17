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

import axios from "axios";
import toast from "react-hot-toast";

// API base URL - connects to your backend
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 second timeout
});

// Request interceptor - adds token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor - handles errors globally
api.interceptors.response.use(
  (response) => {
    const method = response.config.method?.toLowerCase();
    const shouldNotify = ["post", "put", "patch", "delete"].includes(method);

    if (shouldNotify && !response.config.headers["x-silent-toast"]) {
      toast.success(response.data?.message || "Action completed successfully");
    }

    return response;
  },
  (error) => {
    // Handle 401 Unauthorized - redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

// ============ AUTH APIs ============
export const authAPI = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  register: (userData) => api.post("/auth/register", userData),
  getProfile: () => api.get("/auth/me"),
  updateProfile: (profileData) => api.patch("/auth/profile", profileData),
  getUsers: () => api.get("/users"),
  updateUserRole: (id, role) => api.patch(`/users/${id}/role`, { role }),
  updateUserStatus: (id, isActive) =>
    api.patch(`/users/${id}/status`, { isActive }),
  deleteUser: (id) => api.delete(`/users/${id}`),
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },
};

// ============ PRODUCT APIs ============
export const productAPI = {
  getAll: (params = {}) => api.get("/products", { params }),
  getById: (id) => api.get(`/products/${id}`),
  getByCategory: (categoryId) => api.get(`/products?category=${categoryId}`),
  search: (query) => api.get(`/products?search=${query}`),
  create: (payload) => api.post("/products", payload),
  update: (id, payload) => api.put(`/products/${id}`, payload),
  delete: (id) => api.delete(`/products/${id}`),
};

// ============ CATEGORY APIs ============
export const categoryAPI = {
  getAll: () => api.get("/categories"),
  getById: (id) => api.get(`/categories/${id}`),
  create: (payload) => api.post("/categories", payload),
  update: (id, payload) => api.put(`/categories/${id}`, payload),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const orderAPI = {
  create: (payload) => api.post("/orders", payload),
  getAll: () => api.get("/orders"),
  getReport: () => api.get("/orders/report"),
  getById: (id) => api.get(`/orders/${id}`),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
};

export const reviewAPI = {
  getAll: () => api.get("/reviews"),
};

export const adminAPI = {
  getAll: (resource) => api.get(`/admin/${resource}`),
  create: (resource, payload) => api.post(`/admin/${resource}`, payload),
  update: (resource, id, payload) =>
    api.patch(`/admin/${resource}/${id}`, payload),
  delete: (resource, id) => api.delete(`/admin/${resource}/${id}`),
};

export const notificationAPI = {
  getAll: () => api.get("/notifications"),
  markAllRead: () => api.patch("/notifications/read-all"),
};

export default api;
