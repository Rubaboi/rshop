import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Film, Palette, Star, Sparkles, Zap, Award } from 'lucide-react';
import { useStore } from '../store/useStore';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6 },
};

const stagger = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function HomePage() {
  const { theme, services, testimonials } = useStore();
  const isDark = theme === 'dark';

  const stats = [
    { label: 'Projects Delivered', value: '500+' },
    { label: 'Happy Clients', value: '200+' },
    { label: 'Years Experience', value: '5+' },
    { label: 'Awards Won', value: '15+' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className={`relative min-h-screen flex items-center noise-overlay ${
        isDark ? 'bg-gradient-hero' : 'bg-gradient-hero-light'
      }`}>
        {/* Animated orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: isDark
            ? 'linear-gradient(rgba(108,99,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.03) 1px, transparent 1px)'
            : 'linear-gradient(rgba(108,99,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${
                isDark ? 'bg-neon/10 text-neon border-neon/20' : 'bg-neon/10 text-neon-dark border-neon/20'
              }`}>
                <Sparkles size={14} />
                Premium Creative Agency
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tight mb-8"
            >
              We Turn Your
              <br />
              Vision Into{' '}
              <span className="text-gradient">Cinematic</span>
              <br />
              Reality
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className={`text-lg sm:text-xl max-w-2xl mb-10 leading-relaxed ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              Rubaboi is a premium creative studio specializing in professional video editing
              and graphic design. We craft visual stories that captivate, convert, and leave lasting impressions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/portfolio"
                className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-neon text-white font-semibold text-sm hover:bg-neon-light transition-all duration-300 animate-pulse-glow"
              >
                <Play size={18} />
                View Portfolio
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className={`group flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm border transition-all duration-300 ${
                  isDark
                    ? 'border-border-dark text-white hover:bg-white/5'
                    : 'border-gray-300 text-gray-900 hover:bg-gray-100'
                }`}
              >
                Get Started
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className={`w-6 h-10 rounded-full border-2 flex justify-center pt-2 ${
            isDark ? 'border-gray-700' : 'border-gray-300'
          }`}>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 rounded-full bg-neon"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className={`border-y ${isDark ? 'border-border-dark' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                {...stagger}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`py-10 px-6 text-center border-r last:border-r-0 ${
                  isDark ? 'border-border-dark' : 'border-gray-200'
                } ${i < 2 ? 'border-b md:border-b-0' : ''}`}
              >
                <div className="font-heading text-3xl sm:text-4xl font-bold text-gradient mb-1">
                  {stat.value}
                </div>
                <div className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4 ${
              isDark ? 'bg-neon/10 text-neon' : 'bg-neon/10 text-neon-dark'
            }`}>
              <Zap size={12} /> WHAT WE DO
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Services We <span className="text-gradient">Offer</span>
            </h2>
            <p className={`max-w-2xl mx-auto ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
              From cinematic video editing to stunning graphic design, we deliver premium creative solutions tailored to your brand.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service, i) => (
              <motion.div
                key={service.id}
                {...stagger}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link
                  to={`/order/${service.id}`}
                  className={`group block p-8 rounded-2xl border transition-all duration-500 hover:-translate-y-1 ${
                    isDark
                      ? 'bg-surface-card border-border-dark hover:border-neon/30 hover:bg-surface-hover'
                      : 'bg-white border-gray-200 hover:border-neon/30 hover:shadow-xl'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-neon/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {service.category === 'video' ? (
                      <Film size={22} className="text-neon" />
                    ) : (
                      <Palette size={22} className="text-neon" />
                    )}
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-3">{service.title}</h3>
                  <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-neon text-sm font-medium">
                      From ${service.tiers[0].price}
                    </span>
                    <ArrowRight size={16} className="text-neon group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp} className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-neon text-neon font-medium text-sm hover:bg-neon hover:text-white transition-all duration-300"
            >
              View All Services
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Rubaboi */}
      <section className={`py-24 lg:py-32 ${isDark ? 'bg-surface-card' : 'bg-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4 ${
              isDark ? 'bg-neon/10 text-neon' : 'bg-neon/10 text-neon-dark'
            }`}>
              <Award size={12} /> WHY CHOOSE US
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Why <span className="text-gradient">Rubaboi</span>?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Sparkles size={24} />, title: 'Premium Quality', desc: 'Every project receives our highest level of craft and attention to detail.' },
              { icon: <Zap size={24} />, title: 'Fast Delivery', desc: 'Quick turnaround times without compromising on quality.' },
              { icon: <Star size={24} />, title: 'Client-First', desc: 'Your satisfaction is our priority. Unlimited revisions on premium plans.' },
              { icon: <Award size={24} />, title: 'Award-Winning', desc: 'Recognized for excellence in creative design and video production.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                {...stagger}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`p-8 rounded-2xl border text-center transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? 'bg-surface-dark border-border-dark hover:border-neon/30'
                    : 'bg-white border-gray-200 hover:border-neon/30 hover:shadow-lg'
                }`}
              >
                <div className="w-14 h-14 rounded-2xl bg-neon/10 flex items-center justify-center mx-auto mb-5 text-neon">
                  {item.icon}
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{item.title}</h3>
                <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4 ${
              isDark ? 'bg-neon/10 text-neon' : 'bg-neon/10 text-neon-dark'
            }`}>
              <Star size={12} /> TESTIMONIALS
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              What Our Clients <span className="text-gradient">Say</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                {...stagger}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className={`p-8 rounded-2xl border transition-all duration-300 ${
                  isDark
                    ? 'bg-surface-card border-border-dark'
                    : 'bg-white border-gray-200'
                }`}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className={`text-lg leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-neon to-cyan flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className={`relative rounded-3xl p-12 sm:p-16 text-center overflow-hidden ${
              isDark ? 'bg-surface-card' : 'bg-gray-900'
            }`}
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan/20 rounded-full blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-6">
                Ready to Create Something
                <br />
                <span className="text-gradient">Extraordinary</span>?
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-10 text-lg">
                Let's bring your vision to life. Start your project today and experience the Rubaboi difference.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  to="/services"
                  className="px-8 py-4 rounded-xl bg-neon text-white font-semibold hover:bg-neon-light transition-all duration-300"
                >
                  Start a Project
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 rounded-xl border border-gray-700 text-white font-semibold hover:bg-white/5 transition-all duration-300"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
