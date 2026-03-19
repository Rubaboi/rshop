import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, User, LogOut, Shield } from 'lucide-react';
import { useStore } from '../store/useStore';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme, currentUser, logout } = useStore();
  const location = useLocation();
  const isDark = theme === 'dark';

  return (
    <>
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 glass border-b transition-colors duration-300 ${
        isDark ? 'bg-surface-dark/80 border-border-dark' : 'bg-white/80 border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-neon to-cyan flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">R</span>
              </div>
              <span className="font-heading font-bold text-xl tracking-tight">
                Ruba<span className="text-gradient">boi</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    location.pathname === link.path
                      ? 'text-neon bg-neon/10'
                      : isDark
                        ? 'text-gray-400 hover:text-white hover:bg-white/5'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {currentUser ? (
                <div className="hidden md:flex items-center gap-2">
                  {currentUser.role === 'admin' && (
                    <Link
                      to="/admin"
                      className="p-2 rounded-lg text-neon hover:bg-neon/10 transition-all"
                    >
                      <Shield size={18} />
                    </Link>
                  )}
                  <Link
                    to="/dashboard"
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
                      isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-neon to-cyan flex items-center justify-center text-white text-xs font-bold">
                      {currentUser.avatar}
                    </div>
                    <span className="text-sm font-medium">{currentUser.name.split(' ')[0]}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className={`p-2 rounded-lg transition-all ${
                      isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-gray-100 text-gray-600'
                    }`}
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-neon text-white text-sm font-medium hover:bg-neon-light transition-all"
                >
                  <User size={16} />
                  Sign In
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`md:hidden p-2 rounded-lg transition-all ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                }`}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden border-t overflow-hidden ${
                isDark ? 'bg-surface-dark border-border-dark' : 'bg-white border-gray-200'
              }`}
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map(link => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      location.pathname === link.path
                        ? 'text-neon bg-neon/10'
                        : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-2 border-t border-border-dark">
                  {currentUser ? (
                    <>
                      <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-lg text-sm font-medium text-gray-400 hover:text-white">
                        Dashboard
                      </Link>
                      {currentUser.role === 'admin' && (
                        <Link to="/admin" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-lg text-sm font-medium text-neon">
                          Admin Panel
                        </Link>
                      )}
                      <button onClick={() => { logout(); setMobileOpen(false); }} className="block w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-red-400">
                        Log Out
                      </button>
                    </>
                  ) : (
                    <Link to="/auth" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-lg text-sm font-medium text-neon">
                      Sign In / Register
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="pt-16 md:pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className={`border-t transition-colors duration-300 ${
        isDark ? 'bg-surface-dark border-border-dark' : 'bg-white border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-neon to-cyan flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-lg">R</span>
                </div>
                <span className="font-heading font-bold text-xl">Rubaboi</span>
              </div>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                Premium creative agency specializing in video editing and graphic design.
              </p>
            </div>
            <div>
              <h4 className="font-heading font-semibold mb-4">Services</h4>
              <ul className={`space-y-2 text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                <li><Link to="/services" className="hover:text-neon transition-colors">Video Editing</Link></li>
                <li><Link to="/services" className="hover:text-neon transition-colors">Graphic Design</Link></li>
                <li><Link to="/services" className="hover:text-neon transition-colors">Brand Identity</Link></li>
                <li><Link to="/services" className="hover:text-neon transition-colors">Ad Creatives</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold mb-4">Company</h4>
              <ul className={`space-y-2 text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                <li><Link to="/about" className="hover:text-neon transition-colors">About Us</Link></li>
                <li><Link to="/portfolio" className="hover:text-neon transition-colors">Portfolio</Link></li>
                <li><Link to="/contact" className="hover:text-neon transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold mb-4">Connect</h4>
              <ul className={`space-y-2 text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                <li><a href="#" className="hover:text-neon transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-neon transition-colors">YouTube</a></li>
                <li><a href="#" className="hover:text-neon transition-colors">Twitter / X</a></li>
                <li><a href="#" className="hover:text-neon transition-colors">Behance</a></li>
              </ul>
            </div>
          </div>
          <div className={`mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm ${
            isDark ? 'border-border-dark text-gray-600' : 'border-gray-200 text-gray-400'
          }`}>
            <span>© 2025 Rubaboi. All rights reserved.</span>
            <span>Crafted with passion and precision.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
