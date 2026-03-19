import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Mail, MessageCircle, Send, MapPin, Clock, Instagram, Youtube, Twitter } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function ContactPage() {
  const { theme } = useStore();
  const isDark = theme === 'dark';
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className={`py-24 lg:py-32 relative noise-overlay ${isDark ? 'bg-gradient-hero' : 'bg-gradient-hero-light'}`}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 right-1/3 w-80 h-80 bg-neon/10 rounded-full blur-3xl animate-float" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4 ${
              isDark ? 'bg-neon/10 text-neon' : 'bg-neon/10 text-neon-dark'
            }`}
          >
            <Sparkles size={12} /> GET IN TOUCH
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold mb-6"
          >
            Contact <span className="text-gradient">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            Have a project in mind? Let's talk about bringing your vision to life.
          </motion.p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="font-heading text-2xl font-bold mb-6">Let's Connect</h2>

                <div className="space-y-4">
                  {[
                    { icon: <Mail size={20} />, label: 'Email', value: 'hello@rubaboi.com' },
                    { icon: <MessageCircle size={20} />, label: 'WhatsApp', value: '+1 (555) 123-4567' },
                    { icon: <MapPin size={20} />, label: 'Location', value: 'Remote — Worldwide' },
                    { icon: <Clock size={20} />, label: 'Response Time', value: 'Within 2 hours' },
                  ].map(item => (
                    <div
                      key={item.label}
                      className={`flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 ${
                        isDark
                          ? 'bg-surface-card border-border-dark hover:border-neon/20'
                          : 'bg-white border-gray-200 hover:border-neon/20'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-lg bg-neon/10 flex items-center justify-center text-neon shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <div className={`text-xs font-medium mb-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                          {item.label}
                        </div>
                        <div className="font-medium text-sm">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Socials */}
                <div className="mt-8">
                  <h3 className="font-heading font-semibold mb-4">Follow Us</h3>
                  <div className="flex gap-3">
                    {[
                      { icon: <Instagram size={18} />, label: 'Instagram' },
                      { icon: <Youtube size={18} />, label: 'YouTube' },
                      { icon: <Twitter size={18} />, label: 'Twitter' },
                    ].map(s => (
                      <a
                        key={s.label}
                        href="#"
                        className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          isDark
                            ? 'bg-surface-card border border-border-dark hover:border-neon/30 hover:text-neon'
                            : 'bg-white border border-gray-200 hover:border-neon/30 hover:text-neon'
                        }`}
                      >
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/15551234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition-all duration-300"
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                </a>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3"
            >
              <form
                onSubmit={handleSubmit}
                className={`p-8 sm:p-10 rounded-2xl border ${
                  isDark ? 'bg-surface-card border-border-dark' : 'bg-white border-gray-200 shadow-lg'
                }`}
              >
                <h2 className="font-heading text-2xl font-bold mb-6">Send a Message</h2>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      required
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-300 outline-none focus:border-neon focus:ring-1 focus:ring-neon ${
                        isDark
                          ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600'
                          : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                      }`}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Your Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      required
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-300 outline-none focus:border-neon focus:ring-1 focus:ring-neon ${
                        isDark
                          ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600'
                          : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                      }`}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-300 outline-none focus:border-neon focus:ring-1 focus:ring-neon ${
                      isDark
                        ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600'
                        : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                    }`}
                    placeholder="Project inquiry"
                  />
                </div>

                <div className="mb-6">
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-300 outline-none focus:border-neon focus:ring-1 focus:ring-neon resize-none ${
                      isDark
                        ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600'
                        : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                    }`}
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-neon text-white font-semibold hover:bg-neon-light transition-all duration-300"
                >
                  {sent ? (
                    <>✓ Message Sent!</>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
