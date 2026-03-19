import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, UserPlus, Eye, EyeOff } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function AuthPage() {
  const { theme, login, register, currentUser } = useStore();
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  if (currentUser) {
    navigate(currentUser.role === 'admin' ? '/admin' : '/dashboard');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (mode === 'login') {
      const success = login(form.email, form.password);
      if (success) navigate('/dashboard');
      else setError('Invalid email or password.');
    } else {
      if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
      const success = register(form.name, form.email, form.password);
      if (success) navigate('/dashboard');
      else setError('An account with this email already exists.');
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 relative noise-overlay ${
      isDark ? 'bg-gradient-hero' : 'bg-gradient-hero-light'
    }`}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-neon/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-cyan/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative max-w-md w-full p-8 sm:p-10 rounded-2xl border ${
          isDark ? 'bg-surface-card/90 border-border-dark glass' : 'bg-white/90 border-gray-200 glass shadow-xl'
        }`}
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon to-cyan flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-heading font-bold text-xl">R</span>
          </div>
          <h1 className="font-heading text-2xl font-bold">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className={`text-sm mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            {mode === 'login' ? 'Sign in to your account' : 'Join Rubaboi today'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Full Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
                className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all ${
                  isDark
                    ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600'
                    : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                }`}
                placeholder="John Doe"
              />
            </div>
          )}

          <div>
            <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
              className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all ${
                isDark
                  ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600'
                  : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
              }`}
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Password
            </label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
                className={`w-full px-4 py-3 pr-12 rounded-xl border text-sm outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all ${
                  isDark
                    ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600'
                    : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                }`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-neon text-white font-semibold hover:bg-neon-light transition-all"
          >
            {mode === 'login' ? <><LogIn size={18} /> Sign In</> : <><UserPlus size={18} /> Create Account</>}
          </button>
        </form>

        <div className="mt-6 text-center">
          <span className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          </span>
          <button
            onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
            className="text-sm text-neon font-semibold hover:underline"
          >
            {mode === 'login' ? 'Sign Up' : 'Sign In'}
          </button>
        </div>

        <div className={`mt-4 text-center text-xs ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
          Demo Admin: admin@rubaboi.com / admin123
        </div>
      </motion.div>
    </div>
  );
}
