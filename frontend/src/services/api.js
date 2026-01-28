import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * API Service Layer
 * Handles all HTTP requests to the backend
 * Automatically includes authentication token in headers
 */

// Base URL - Update this to your backend URL
// For local development on device/emulator: use 10.0.2.2 (Android emulator's alias for host localhost)
// For iOS simulator: use localhost or 127.0.0.1
// For physical devices: use your machine's local IP address (e.g., 192.168.x.x)
// For production: your deployed backend URL
const API_BASE_URL = "http://10.0.2.2:5000/";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("userToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error
      console.error("API Error:", error.response.data);
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error("Network Error:", error.request);
      return Promise.reject({
        success: false,
        message: "Network error. Please check your connection.",
      });
    } else {
      // Something else happened
      console.error("Error:", error.message);
      return Promise.reject({ success: false, message: error.message });
    }
  },
);

/**
 * Authentication APIs
 */
export const authAPI = {
  login: async (email, password) => {
    const response = await api.post("/api/auth/login", { email, password });
    return response.data;
  },

  register: async (name, email, password, role = "user") => {
    const response = await api.post("/api/auth/register", {
      name,
      email,
      password,
      role,
    });
    return response.data;
  },
};

/**
 * Package APIs
 */
export const packageAPI = {
  createPackage: async (packageData) => {
    const response = await api.post("/api/packages", packageData);
    return response.data;
  },

  updatePackage: async (id, packageData) => {
    const response = await api.put(`/api/packages/${id}`, packageData);
    return response.data;
  },

  getAllPackages: async () => {
    const response = await api.get("/api/packages");
    return response.data;
  },

  getPackageById: async (id) => {
    const response = await api.get(`/api/packages/${id}`);
    return response.data;
  },
};

/**
 * Assignment APIs
 */
export const assignmentAPI = {
  assignPackage: async (userId, packageId) => {
    const response = await api.post("/api/assign-package", {
      userId,
      packageId,
    });
    return response.data;
  },

  getAllUsers: async () => {
    const response = await api.get("/api/assign-package/users");
    return response.data;
  },
};

export default api;
