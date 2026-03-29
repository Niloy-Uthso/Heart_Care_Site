import axios from "axios";
import { useEffect } from "react";

const axiosSecure = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // 🔥 from .env
//   withCredentials: true,
});

const useAxiosSecure = () => {

  useEffect(() => {
    // 🔥 request interceptor (empty for now)
    const requestInterceptor = axiosSecure.interceptors.request.use(
      (config) => {
        // 👉 later you can add token here
        return config;
      },
      (error) => Promise.reject(error)
    );

    // 🔥 response interceptor (basic error handling)
    const responseInterceptor = axiosSecure.interceptors.response.use(
      (response) => response,
      (error) => {
        console.log("API Error:", error.response?.data || error.message);
        return Promise.reject(error);
      }
    );

    // 🔥 cleanup
    return () => {
      axiosSecure.interceptors.request.eject(requestInterceptor);
      axiosSecure.interceptors.response.eject(responseInterceptor);
    };
  }, []);

  return axiosSecure;
};

export default useAxiosSecure;