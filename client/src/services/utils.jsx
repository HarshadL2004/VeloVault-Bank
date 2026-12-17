import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { enqueueSnackbar } from 'notistack';
import api from './api';
import { ACCESS_TOKEN, REFRESH_TOKEN } from '../constants';
import { DEMO_BRANCHES } from './bankingData';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

const decodeTokenSafe = (token) => {
  try {
    if (!token) return null;
    const decoded = jwtDecode(token);
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
};

export const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(() => decodeTokenSafe(localStorage.getItem(ACCESS_TOKEN)));
  const [auth, setAuth] = useState(() => Boolean(decodeTokenSafe(localStorage.getItem(ACCESS_TOKEN))));
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const syncAuthFromStorage = useCallback(() => {
    const token = localStorage.getItem(ACCESS_TOKEN);
    const decoded = decodeTokenSafe(token);
    setUser(decoded);
    setAuth(Boolean(decoded));
    return Boolean(decoded);
  }, []);

  useEffect(() => {
    syncAuthFromStorage();
  }, [syncAuthFromStorage]);

  const fetchBranches = useCallback(async () => {
    try {
      const response = await api.get('branches/');
      if (response.status === 200 && Array.isArray(response.data) && response.data.length > 0) {
        setBranches(response.data);
      } else {
        setBranches(DEMO_BRANCHES);
      }
    } catch {
      // Fallback branches so registration UI stays functional when backend is offline
      setBranches(DEMO_BRANCHES);
    }
  }, []);

  useEffect(() => {
    fetchBranches();
  }, [fetchBranches]);

  const signIn = async (credentials) => {
    setLoading(true);
    try {
      const response = await api.post('token/', credentials);
      if (response.status === 200 && response.data?.access) {
        localStorage.setItem(ACCESS_TOKEN, response.data.access);
        if (response.data.refresh) {
          localStorage.setItem(REFRESH_TOKEN, response.data.refresh);
        }
        const decoded = decodeTokenSafe(response.data.access);
        setUser(decoded);
        setAuth(true);
        enqueueSnackbar('Welcome back to VeloVault!', { variant: 'success' });
        navigate('/customer_dashboard/dashview');
        return { ok: true };
      }
      return { ok: false, error: 'Unexpected response from server.' };
    } catch (error) {
      const detail =
        error?.response?.data?.detail ||
        error?.response?.data?.non_field_errors?.[0] ||
        'Unable to sign in. Please check your email and password.';
      enqueueSnackbar(detail, { variant: 'error' });
      return { ok: false, error: detail };
    } finally {
      setLoading(false);
    }
  };

  const registerUser = async (payload) => {
    setLoading(true);
    try {
      const response = await api.post('users/register/', payload);
      if (response.status === 201) {
        enqueueSnackbar('Account created! Please sign in to continue.', { variant: 'success' });
        navigate('/signin');
        return { ok: true };
      }
      return { ok: false, error: 'Registration did not complete.' };
    } catch (error) {
      const data = error?.response?.data;
      let message = 'Registration failed. Please verify your details.';
      if (data && typeof data === 'object') {
        const firstKey = Object.keys(data)[0];
        if (firstKey) {
          const val = data[firstKey];
          message = Array.isArray(val) ? `${firstKey}: ${val[0]}` : String(val);
        }
      }
      enqueueSnackbar(message, { variant: 'error' });
      return { ok: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    const refreshToken = localStorage.getItem(REFRESH_TOKEN);
    setLoading(true);
    try {
      if (refreshToken) {
        await api.post('logout/', { refresh_token: refreshToken });
      }
    } catch {
      // Proceed with local sign-out even if server blacklist request fails
    } finally {
      localStorage.removeItem(ACCESS_TOKEN);
      localStorage.removeItem(REFRESH_TOKEN);
      setUser(null);
      setAuth(false);
      setLoading(false);
      enqueueSnackbar('Signed out safely.', { variant: 'info' });
      navigate('/signin');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        auth,
        setAuth,
        branches,
        setBranches,
        fetchBranches,
        loading,
        setLoading,
        signIn,
        registerUser,
        handleLogout,
        syncAuthFromStorage,
        scrollToTop,
        navigate,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
