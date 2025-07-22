import axios from 'axios';
import { useEffect, useState } from 'react';

const useAxios = () => {
  const [axiosInstance, setAxiosInstance] = useState(null);

  useEffect(() => {
    const instance = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Optional: add interceptors
    instance.interceptors.response.use(
      (response) => response,
      (error) => {
        // Handle global errors (401, 403, etc.)
        return Promise.reject(error);
      }
    );

    setAxiosInstance(instance);
  }, []);

  return axiosInstance;
};

export default useAxios;
