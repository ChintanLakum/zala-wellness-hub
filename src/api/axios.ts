import axios, { InternalAxiosRequestConfig } from "axios";

/* ================= AXIOS INSTANCE ================= */

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
});

/* ================= REQUEST INTERCEPTOR ================= */

API.interceptors.request.use((req: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem("adminToken");

  if (token && req.headers) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;
