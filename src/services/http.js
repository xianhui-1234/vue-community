import axios from 'axios';
import { useAuthStore } from '../store/auth';

const http = axios.create({
  baseURL: '/api/admin',
  timeout: 10000
});

http.interceptors.request.use((config) => {
  const authStore = useAuthStore();
  if (authStore.token) {
    config.headers['X-ADMIN-TOKEN'] = authStore.token;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error?.response?.status;
    if (status === 401) {
      useAuthStore().signOut();
      window.location.hash = '#/login';
    }
    return Promise.reject(error);
  }
);

export default http;
