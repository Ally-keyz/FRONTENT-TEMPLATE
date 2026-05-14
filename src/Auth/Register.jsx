/**
 * Register.jsx  –  Account creation page.
 * Matches Login's split-panel layout.
 * Backend: POST /api/auth/signup  →  { name, email, password }
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { authApi } from '../api/apiClient';
import Button    from '../components/Button';
import FormField from '../components/FormField';
import { useToast } from '../components/Toast';

export default function Register() {
  const [form,    setForm]    = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors,  setErrors]  = useState({});
  const navigate = useNavigate();
  const toast    = useToast();

  const set = (field) => (val) => setForm((f) => ({ ...f, [field]: val }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())               e.name     = 'Full name is required';
    if (!form.email.trim())              e.email    = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password)                  e.password = 'Password is required';
    else if (form.password.length < 6)   e.password = 'Minimum 6 characters';
    if (!form.confirm)                   e.confirm  = 'Please confirm your password';
    else if (form.confirm !== form.password) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    try {
      setLoading(true);
      const data = await authApi.signup({
        name:     form.name.trim(),
        email:    form.email.trim(),
        password: form.password,
      });

      localStorage.setItem('token', data.data?.accessToken ?? '');
      localStorage.setItem('user',  JSON.stringify(data.data?.user ?? {}));

      toast.success('Account created — welcome!');
      navigate('/Dashbaord/overview');
    } catch (err) {
      toast.error(err.message ?? 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === 'Enter') handleRegister(); };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-[760px] flex rounded-md h-[500px] overflow-hidden shadow-lg">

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
              Get started today.<br />
              <span className="text-white/60">Your team awaits.</span>
            </p>
            <p className="text-[12px] text-white/50 mt-3 leading-relaxed">
              Create your admin account and start managing employees, departments, and payroll.
            </p>
          </div>

          <div className="mt-auto pt-10 border-t border-white/20">
            <p className="text-[11px] text-white/40">
              © {new Date().getFullYear()} EPMS · All rights reserved
            </p>
          </div>
        </div>

        {/* ── Right panel ── */}
        <div className="flex-1 bg-white p-8 sm:p-10 flex flex-col justify-center overflow-y-auto">
          <div className="mb-6">
            <h2 className="text-[20px] font-bold text-gray-800">Create account</h2>
            <p className="text-[13px] text-gray-400 mt-1">
              Already have an account?{' '}
              <Link to="/" className="text-[#008A75] font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </div>

          <div className="space-y-3">
            <FormField label="Full name" required error={errors.name}>
              <FormField.Input
                type="text"
                value={form.name}
                onChange={set('name')}
                placeholder="Jane Doe"
                onKeyDown={handleKey}
                autoComplete="name"
              />
            </FormField>

            <FormField label="Email address" required error={errors.email}>
              <FormField.Input
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder="you@company.com"
                onKeyDown={handleKey}
                autoComplete="email"
              />
            </FormField>

            <FormField label="Password" required error={errors.password}>
              <div className="relative">
                <FormField.Input
                  type={showPwd ? 'text' : 'password'}
                  value={form.password}
                  onChange={set('password')}
                  placeholder="Min. 6 characters"
                  onKeyDown={handleKey}
                  autoComplete="new-password"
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

            <FormField label="Confirm password" required error={errors.confirm}>
              <FormField.Input
                type={showPwd ? 'text' : 'password'}
                value={form.confirm}
                onChange={set('confirm')}
                placeholder="Repeat your password"
                onKeyDown={handleKey}
                autoComplete="new-password"
              />
            </FormField>
          </div>

          <Button
            className="mt-5 rounded-md"
            fullWidth
            size="lg"
            loading={loading}
            icon={<UserPlus className="w-4 h-4" />}
            onClick={handleRegister}
          >
            Create account
          </Button>

          <p className="text-[11px] text-gray-400 text-center mt-4">
            Protected by JWT authentication
          </p>
        </div>
      </div>
    </div>
  );
}