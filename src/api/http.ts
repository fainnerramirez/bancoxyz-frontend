import axios from 'axios';
import { useAuthStore } from 'features/auth/store/authStore';

export const http = axios.create();

http.interceptors.request.use((config) => {
  const token = useAuthStore.getState()?.session?.token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});