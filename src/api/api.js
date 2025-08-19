import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7221/api',
  withCredentials: true,
});

api.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const getUserProfile = () => api.get("/User/profile");
export const updateUserProfile = (data) => api.put("/User/profile", data);

export default api;
