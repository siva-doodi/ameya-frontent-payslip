// utils/api.js
import axios from "axios";
import { useRouter } from "next/navigation";

let router;

export const setRouter = (r) => {
  router = r;
};

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
  withCredentials: true, // include cookies
});

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Session expired
      alert("Session expired. Please login again.");

      if (router) {
        router.push("/login"); // redirect to login
      } else {
        window.location.href = "/login"; // fallback
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;
