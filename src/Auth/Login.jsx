/**
 * Login.jsx  –  Clean, minimal login page.
 * Uses the real /api/auth/login endpoint.
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { authApi } from '../api/apiClient';
import Button    from '../components/Button';
import FormField from '../components/FormField';
import { useToast } from '../components/Toast';

export default function Login() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPwd,  setShowPwd]  = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [errors,   setErrors]   = useState({});
  const navigate = useNavigate();
  const toast    = useToast();

  const validate = () => {
    const e = {};
    if (!email)    e.email    = 'Email is required';
    if (!password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    try {
      setLoading(true);
      const data = await authApi.login({ email, password });

      localStorage.setItem('token', data.data?.accessToken ?? '');
      localStorage.setItem('user',  JSON.stringify(data.data?.user ?? {}));

      toast.success('Welcome back!');
      navigate('/dashboard/overview');
    } catch (err) {
      toast.error(err.message ?? 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === 'Enter') handleLogin(); };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-[760px] flex rounded-md h-[430px] overflow-hidden shadow-lg">

        {/* ── Left panel ── */}
        <div className="hidden sm:flex flex-col w-5/12 bg-black p-10 text-white">
          <div className="mb-auto">
            <h1 className="text-[22px] font-bold tracking-tight mb-1">EPMS</h1>
            <p className="text-[12px] text-white/60 font-medium uppercase tracking-widest">
              Employee Management
            </p>
          </div>

          <div className="mt-10">
            <p className="text-[18px] font-semibold leading-snug">
              Manage your workforce<br />
              <span className="text-white/60">with clarity.</span>
            </p>
            <p className="text-[12px] text-white/50 mt-3 leading-relaxed">
              Track employees, departments, and payroll — all in one place.
            </p>
          </div>

          <div className="mt-auto pt-10 border-t border-white/20">
            <p className="text-[11px] text-white/40">
              © {new Date().getFullYear()} EPMS · All rights reserved
            </p>
          </div>
        </div>

        {/* ── Right panel ── */}
        <div className="flex-1 bg-white p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-[20px] font-bold text-gray-800">Sign in</h2>
            <p className="text-[13px] text-gray-400 mt-1">
              Don't have an account?{' '}
              <Link to="/register" className="text-[#008A75] font-semibold hover:underline">
                Create one
              </Link>
            </p>
          </div>

          <div className="space-y-4">
            <FormField label="Email address" required error={errors.email}>
              <FormField.Input
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="you@company.com"
                onKeyDown={handleKey}
                autoComplete="email"
              />
            </FormField>

            <FormField label="Password" required error={errors.password}>
              <div className="relative">
                <FormField.Input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={setPassword}
                  placeholder="••••••••"
                  onKeyDown={handleKey}
                  autoComplete="current-password"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </FormField>
          </div>

          <Button
            className="mt-6 rounded-md"
            fullWidth
            size="lg"
            loading={loading}
            icon={<LogIn className="w-4 h-4" />}
            onClick={handleLogin}
          >
            Sign in
          </Button>

          <p className="text-[11px] text-gray-400 text-center mt-6">
            Protected by JWT authentication
          </p>
        </div>
      </div>
    </div>
  );
}