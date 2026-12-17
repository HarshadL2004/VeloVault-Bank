import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import dayjs from 'dayjs';
import { ACCESS_TOKEN, REFRESH_TOKEN } from '../constants';

const rawBaseURL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api/';
export const baseURL = rawBaseURL.endsWith('/') ? rawBaseURL : `${rawBaseURL}/`;

const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  async (req) => {
    const accessToken = localStorage.getItem(ACCESS_TOKEN) || '';
    const refreshToken = localStorage.getItem(REFRESH_TOKEN) || '';

    if (accessToken) {
      try {
        const user = jwtDecode(accessToken);
        const isExpired = dayjs.unix(user.exp).diff(dayjs()) < 1000;

        if (!isExpired) {
          req.headers.Authorization = `Bearer ${accessToken}`;
          return req;
        }

        if (refreshToken) {
          const response = await axios.post(`${baseURL}token/refresh/`, {
            refresh: refreshToken,
          });
          const newAccess = response.data.access;
          localStorage.setItem(ACCESS_TOKEN, newAccess);
          req.headers.Authorization = `Bearer ${newAccess}`;
          return req;
        }
      } catch (error) {
        try {
          if (refreshToken) {
            await axios.post(`${baseURL}logout/`, {
              refresh_token: refreshToken,
            });
          }
        } catch (logoutErr) {
          // Ignore logout errors during expired session cleanup
        }
        localStorage.removeItem(ACCESS_TOKEN);
        localStorage.removeItem(REFRESH_TOKEN);
        if (window.location.pathname.startsWith('/customer_dashboard')) {
          window.location.href = '/signin';
        }
        return Promise.reject(error);
      }
    }

    return req;
  },
  (error) => Promise.reject(error)
);

export default api;