'use client';
// components/ui/AuthModal.tsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, EyeOff, Phone, Lock, User } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import Button from './Button';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'login' | 'signup';
}

export default function AuthModal({ isOpen, onClose, defaultTab = 'login' }: AuthModalProps) {
  const [tab, setTab] = useState<'login' | 'signup'>(defaultTab);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const { login, signup } = useAuth();

  const [loginForm, setLoginForm] = useState({ mobile: '', password: '' });
  const [signupForm, setSignupForm] = useState({ fullName: '', mobile: '', password: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { setTab(defaultTab); }, [defaultTab]);
  useEffect(() => { setError(''); setSuccessMsg(''); }, [tab, isOpen]);
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    const res = await login(loginForm);
    setLoading(false);
    if (res.success) { setSuccessMsg(res.message || 'Welcome back!'); setTimeout(onClose, 1200); }
    else setError(res.error || 'Login failed');
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    const res = await signup(signupForm);
    setLoading(false);
    if (res.success) { setSuccessMsg(res.message || 'Account created!'); setTimeout(onClose, 1400); }
    else setError(res.error || 'Signup failed');
  };

  const inputClass = 'w-full bg-[#FDF5F7] border border-[#E8C8D4] rounded-2xl px-5 py-3.5 text-[#3D1A24] placeholder:text-[#C4A0AE] text-sm outline-none focus:border-[#C4637A] focus:ring-2 focus:ring-[#C4637A]/10 transition-all';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#1A0810]/75 backdrop-blur-md"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 32 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 22, stiffness: 280 }}
            className="relative w-full max-w-md bg-white rounded-[2rem] overflow-hidden shadow-2xl"
          >
            {/* Top accent */}
            <div className="h-1 w-full bg-gradient-to-r from-[#E8C8D4] via-[#C4637A] to-[#6B2D3E]" />

            <div className="p-8 sm:p-10">
              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 w-9 h-9 bg-[#FDF5F7] rounded-full flex items-center justify-center text-[#C4637A] hover:bg-[#F5DDE5] transition-all hover:rotate-90 duration-300"
              >
                <X size={16} />
              </button>

              {/* Logo */}
              <div className="text-center mb-7">
                <div className="text-[#6B2D3E] font-serif text-2xl font-semibold tracking-wide">
                  Ponies & Pilates
                </div>
                <div className="text-[#C4637A] text-xs tracking-[0.2em] uppercase mt-1 font-light italic">
                  India · Mahalaxmi
                </div>
              </div>

              {/* Tabs */}
              <div className="flex bg-[#FDF5F7] rounded-full p-1 mb-7">
                {(['login', 'signup'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`flex-1 py-2.5 rounded-full text-xs font-medium tracking-widest uppercase transition-all duration-300 ${
                      tab === t
                        ? 'bg-white text-[#6B2D3E] shadow-md'
                        : 'text-[#B08090] hover:text-[#6B2D3E]'
                    }`}
                  >
                    {t === 'login' ? 'Sign In' : 'Join Us'}
                  </button>
                ))}
              </div>

              {/* Feedback */}
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="mb-4 p-3.5 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-xs text-center"
                  >
                    {error}
                  </motion.div>
                )}
                {successMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="mb-4 p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-600 text-xs text-center"
                  >
                    {successMsg}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Login Form */}
              <AnimatePresence mode="wait">
                {tab === 'login' && (
                  <motion.form
                    key="login"
                    initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.22 }}
                    onSubmit={handleLogin}
                    className="space-y-4"
                  >
                    <div className="relative">
                      <Phone size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C4637A]" />
                      <input
                        type="tel" placeholder="Mobile Number (10 digits)"
                        value={loginForm.mobile}
                        onChange={e => setLoginForm(p => ({ ...p, mobile: e.target.value }))}
                        className={`${inputClass} pl-11`}
                        maxLength={10} required
                      />
                    </div>
                    <div className="relative">
                      <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C4637A]" />
                      <input
                        type={showPassword ? 'text' : 'password'} placeholder="Password"
                        value={loginForm.password}
                        onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
                        className={`${inputClass} pl-11 pr-11`}
                        required
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C4A0AE] hover:text-[#C4637A] transition-colors">
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                    <Button type="submit" size="md" loading={loading} className="w-full mt-2">
                      Sign In ✦
                    </Button>
                    <p className="text-center text-[#B08090] text-xs pt-1">
                      Don&apos;t have an account?{' '}
                      <button type="button" onClick={() => setTab('signup')} className="text-[#C4637A] hover:text-[#6B2D3E] font-medium transition-colors">
                        Join Us
                      </button>
                    </p>
                  </motion.form>
                )}

                {tab === 'signup' && (
                  <motion.form
                    key="signup"
                    initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.22 }}
                    onSubmit={handleSignup}
                    className="space-y-4"
                  >
                    <div className="relative">
                      <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C4637A]" />
                      <input
                        type="text" placeholder="Full Name"
                        value={signupForm.fullName}
                        onChange={e => setSignupForm(p => ({ ...p, fullName: e.target.value }))}
                        className={`${inputClass} pl-11`}
                        required
                      />
                    </div>
                    <div className="relative">
                      <Phone size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C4637A]" />
                      <input
                        type="tel" placeholder="Mobile Number (10 digits)"
                        value={signupForm.mobile}
                        onChange={e => setSignupForm(p => ({ ...p, mobile: e.target.value }))}
                        className={`${inputClass} pl-11`}
                        maxLength={10} required
                      />
                    </div>
                    <div className="relative">
                      <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C4637A]" />
                      <input
                        type={showPassword ? 'text' : 'password'} placeholder="Password (min 8 characters)"
                        value={signupForm.password}
                        onChange={e => setSignupForm(p => ({ ...p, password: e.target.value }))}
                        className={`${inputClass} pl-11 pr-11`}
                        required minLength={8}
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C4A0AE] hover:text-[#C4637A] transition-colors">
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                    <Button type="submit" size="md" loading={loading} className="w-full mt-2">
                      Create Account ✦
                    </Button>
                    <p className="text-center text-[#B08090] text-xs pt-1">
                      By joining you agree to our{' '}
                      <a href="#" className="text-[#C4637A] hover:underline">Terms of Service</a>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
