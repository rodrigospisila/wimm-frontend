import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: '/api', // Use relative path for same-origin requests
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getCurrentUser: () => api.get('/auth/me'),
  changePassword: (passwordData) => api.post('/auth/change-password', passwordData),
};

// User API
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (userData) => api.put('/users/profile', userData),
  getSettings: () => api.get('/users/settings'),
  updateSettings: (settings) => api.put('/users/settings', settings),
  setPin: (pinData) => api.post('/users/pin', pinData),
  removePin: () => api.delete('/users/pin'),
};

// Wallet API
export const walletAPI = {
  getWallets: () => api.get('/wallets/'),
  createWallet: (walletData) => api.post('/wallets/', walletData),
  getWallet: (id) => api.get(`/wallets/${id}`),
  updateWallet: (id, walletData) => api.put(`/wallets/${id}`, walletData),
  deleteWallet: (id) => api.delete(`/wallets/${id}`),
  getWalletsSummary: () => api.get('/wallets/summary'),
};

// Category API
export const categoryAPI = {
  getCategories: () => api.get('/categories/'),
  getCategoriesFlat: () => api.get('/categories/flat'),
  createCategory: (categoryData) => api.post('/categories/', categoryData),
  getCategory: (id) => api.get(`/categories/${id}`),
  updateCategory: (id, categoryData) => api.put(`/categories/${id}`, categoryData),
  deleteCategory: (id) => api.delete(`/categories/${id}`),
  getCategoriesByType: (type) => api.get(`/categories/by-type/${type}`),
};

// Transaction API
export const transactionAPI = {
  getTransactions: (params = {}) => api.get('/transactions/', { params }),
  createTransaction: (transactionData) => api.post('/transactions/', transactionData),
  getTransaction: (id) => api.get(`/transactions/${id}`),
  updateTransaction: (id, transactionData) => api.put(`/transactions/${id}`, transactionData),
  deleteTransaction: (id) => api.delete(`/transactions/${id}`),
  getTransactionsSummary: () => api.get('/transactions/summary'),
};

// Credit Card API
export const creditCardAPI = {
  getCreditCards: () => api.get('/credit-cards/'),
  createCreditCard: (cardData) => api.post('/credit-cards/', cardData),
  getCreditCard: (id) => api.get(`/credit-cards/${id}`),
  updateCreditCard: (id, cardData) => api.put(`/credit-cards/${id}`, cardData),
  deleteCreditCard: (id) => api.delete(`/credit-cards/${id}`),
  getCardTransactions: (id, params = {}) => api.get(`/credit-cards/${id}/transactions`, { params }),
  createCardTransaction: (id, transactionData) => api.post(`/credit-cards/${id}/transactions`, transactionData),
  getCurrentBill: (id) => api.get(`/credit-cards/${id}/bill`),
};

export default api;
