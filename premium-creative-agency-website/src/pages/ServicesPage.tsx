import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Film, Palette, Check, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function ServicesPage() {
  const { theme, services } = useStore();
  const isDark = theme === 'dark';
  const [filter, setFilter] = useState<'all' | 'video' | 'design'>('all');

  const filtered = filter === 'all' ? services : services.filter(s => s.category === filter);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className={`py-24 lg:py-32 relative noise-overlay ${isDark ? 'bg-gradient-hero' : 'bg-gradient-hero-light'}`}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-neon/10 rounded-full blur-3xl animate-float" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4 ${
              isDark ? 'bg-neon/10 text-neon' : 'bg-neon/10 text-neon-dark'
            }`}
          >
            <Sparkles size={12} /> OUR SERVICES
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold mb-6"
          >
            Creative <span className="text-gradient">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            Professional video editing and graphic design services tailored to elevate your brand.
          </motion.p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center gap-2 mb-12">
            {(['all', 'video', 'design'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  filter === f
                    ? 'bg-neon text-white'
                    : isDark
                      ? 'bg-surface-card text-gray-400 hover:text-white border border-border-dark'
                      : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
                }`}
              >
                {f === 'all' ? 'All Services' : f === 'video' ? '🎬 Video Editing' : '🎨 Graphic Design'}
              </button>
            ))}
          </div>

          <div className="space-y-12">
            {filtered.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`rounded-2xl border overflow-hidden ${
                  isDark ? 'bg-surface-card border-border-dark' : 'bg-white border-gray-200'
                }`}
              >
                <div className="p-8 sm:p-10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-neon/10 flex items-center justify-center shrink-0">
                      {service.category === 'video' ? (
                        <Film size={22} className="text-neon" />
                      ) : (
                        <Palette size={22} className="text-neon" />
                      )}
                    </div>
                    <div>
                      <h2 className="font-heading text-2xl font-bold">{service.title}</h2>
                      <p className={`mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Pricing Tiers */}
                  <div className="grid md:grid-cols-3 gap-4">
                    {service.tiers.map((tier, j) => (
                      <div
                        key={tier.name}
                        className={`relative p-6 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
                          j === 1
                            ? 'border-neon/50 bg-neon/5'
                            : isDark
                              ? 'border-border-dark bg-surface-dark hover:border-neon/20'
                              : 'border-gray-200 bg-gray-50 hover:border-neon/20'
                        }`}
                      >
                        {j === 1 && (
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-neon text-white text-xs font-medium">
                            Popular
                          </span>
                        )}
                        <h3 className="font-heading font-semibold text-lg mb-1">{tier.name}</h3>
                        <div className="flex items-baseline gap-1 mb-4">
                          <span className="text-3xl font-heading font-bold text-gradient">${tier.price}</span>
                          <span className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>/project</span>
                        </div>
                        <ul className="space-y-2 mb-6">
                          {tier.features.map(f => (
                            <li key={f} className="flex items-start gap-2 text-sm">
                              <Check size={16} className="text-cyan mt-0.5 shrink-0" />
                              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{f}</span>
                            </li>
                          ))}
                        </ul>
                        <Link
                          to={`/order/${service.id}?tier=${tier.name.toLowerCase()}`}
                          className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                            j === 1
                              ? 'bg-neon text-white hover:bg-neon-light'
                              : isDark
                                ? 'bg-white/5 text-white hover:bg-white/10 border border-border-dark'
                                : 'bg-gray-900 text-white hover:bg-gray-800'
                          }`}
                        >
                          Order Now
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
