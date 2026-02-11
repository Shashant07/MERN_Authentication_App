// src/axios.js
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:4000/", // 🔁 Replace with your real backend URL
  withCredentials: true,
});

export default axiosInstance;
