import axios from "axios";

// Prefer environment variable when available (configured in Vercel as VITE_API_URL)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const apiBaseUrl = (import.meta as any).env?.VITE_API_URL || "https://tms-backend-nu.vercel.app/api";

const axiosInstance = axios.create({
  baseURL: apiBaseUrl,
});

// Authorization header added automatically
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
