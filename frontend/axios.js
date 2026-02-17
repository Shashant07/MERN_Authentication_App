// src/axios.js
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_URL}`, // 🔁 Replace with your real backend URL
  withCredentials: true,
});

export default axiosInstance;
