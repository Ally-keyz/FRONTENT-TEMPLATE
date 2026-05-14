/**
 * layouts/useShell.js  –  Shared auth logic for every layout shell.
 *
 * Returns { user, handleLogout } — plug into any shell component.
 */

import { useEffect, useState } from 'react';
import { useNavigate }         from 'react-router-dom';
import { authApi }             from '../api/ApiClient';

export function useShell() {
  const [user, setUser] = useState(null);
  const navigate        = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/'); return; }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      if (payload.exp < Date.now() / 1000) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
        return;
      }
    } catch {
      navigate('/');
      return;
    }

    const stored = localStorage.getItem('user');
    setUser(stored ? JSON.parse(stored) : {});
  }, [navigate]);

  const handleLogout = async () => {
    try { await authApi.logout(); } catch { /* ignore */ }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return { user, handleLogout };
}