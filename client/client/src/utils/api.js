// client/src/utils/api.js
// Pre-configured Axios instance — all API calls go through here

import axios from "axios";

const api = axios.create({
  baseURL: "/api", // proxied to http://localhost:5000/api via vite.config.js
  headers: { "Content-Type": "application/json" },
});

// Attach token on every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("hb_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Global error handling
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("hb_token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default api;
