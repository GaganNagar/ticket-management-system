import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  clearAuth,
  getToken,
  login as loginRequest,
  logout as logoutRequest,
  saveAuth,
} from '../services/api';

export default function useAuth() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function login(event) {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      const data = await loginRequest({
        email: email.trim(),
        password,
      });

      saveAuth(data.token, data.user);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    try {
      await logoutRequest();
    } catch {
      // Logout locally even if the server is unavailable.
    }

    clearAuth();
    navigate('/login', { replace: true });
  }

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    loading,
    isLoggedIn: Boolean(getToken()),
    login,
    logout,
  };
}
