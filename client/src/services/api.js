import axios from 'axios';

const rawApiUrl = (process.env.REACT_APP_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');
export const API_BASE_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`;
export const API_ORIGIN = API_BASE_URL.replace(/\/api$/, '');

const API = axios.create({
  baseURL: API_BASE_URL,
});

// Attach JWT token to every request automatically
API.interceptors.request.use((req) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const token = JSON.parse(userInfo).token;
    if (token) {
      req.headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return req;
});

export default API;