import axios from 'axios';
// Use environment variable from .env
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5121/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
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

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const bookingAPI = {
  // Calculate trip distance and cost
  calculateTrip: async (data) => {
    const response = await api.post('/trips/calculate', data);
    return response.data;
  },

  // Create a new booking
  createBooking: async (data) => {
    const response = await api.post('/bookings', data);
    return response.data;
  },

  // Get booking details
  getBooking: async (id) => {
    const response = await api.get(`/bookings/${id}`);
    return response.data;
  },

  // Send confirmation email
  sendConfirmation: async (data) => {
    const response = await api.post('/email/confirmation', data);
    return response.data;
  },

  // Get available buses
  getAvailableBuses: async (params) => {
    const response = await api.get('/buses/available', { params });
    return response.data;
  }
};

export default api;
