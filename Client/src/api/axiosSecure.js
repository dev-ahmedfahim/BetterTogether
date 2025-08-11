import axios from "axios";

// Create a new instance of axios with a base URL
const axiosSecure = axios.create({
  baseURL: "https://better-together-server-side.vercel.app",
});

// Use an interceptor to add the JWT to every request
axiosSecure.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosSecure;
