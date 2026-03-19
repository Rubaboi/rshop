import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ExternalLink, X } from 'lucide-react';
import { useStore } from '../store/useStore';

const categories = [
  { key: 'all', label: 'All Work' },
  { key: 'video', label: 'Video' },
  { key: 'graphics', label: 'Graphics' },
  { key: 'ads', label: 'Ads' },
  { key: 'social', label: 'Social Media' },
] as const;

export default function PortfolioPage() {
  const { theme, portfolio } = useStore();
  const isDark = theme === 'dark';
  const [filter, setFilter] = useState<string>('all');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = filter === 'all' ? portfolio : portfolio.filter(p => p.category === filter);
  const selectedItem = portfolio.find(p => p.id === selected);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className={`py-24 lg:py-32 relative noise-overlay ${isDark ? 'bg-gradient-hero' : 'bg-gradient-hero-light'}`}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-cyan/10 rounded-full blur-3xl animate-float" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4 ${
              isDark ? 'bg-neon/10 text-neon' : 'bg-neon/10 text-neon-dark'
            }`}
          >
            <Sparkles size={12} /> OUR WORK
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold mb-6"
          >
            Our <span className="text-gradient">Portfolio</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            A showcase of our finest work across video editing, graphic design, and creative content.
          </motion.p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map(cat => (
              <button
                key={cat.key}
                onClick={() => setFilter(cat.key)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  filter === cat.key
                    ? 'bg-neon text-white'
                    : isDark
                      ? 'bg-surface-card text-gray-400 hover:text-white border border-border-dark'
                      : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelected(item.id)}
                  className={`group cursor-pointer rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 ${
                    isDark
                      ? 'bg-surface-card border-border-dark hover:border-neon/30'
                      : 'bg-white border-gray-200 hover:border-neon/30 hover:shadow-xl'
                  }`}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <ExternalLink size={20} className="text-white ml-auto" />
                    </div>
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full bg-black/50 text-white text-xs font-medium backdrop-blur-sm capitalize">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-semibold text-lg mb-1">{item.title}</h3>
                    <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className={`text-lg ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                No items in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className={`max-w-4xl w-full rounded-2xl overflow-hidden ${
                isDark ? 'bg-surface-card' : 'bg-white'
              }`}
            >
              <div className="relative">
                <img src={selectedItem.image} alt={selectedItem.title} className="w-full aspect-video object-cover" />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-8">
                <span className="px-3 py-1 rounded-full bg-neon/10 text-neon text-xs font-medium capitalize">
                  {selectedItem.category}
                </span>
                <h2 className="font-heading text-2xl font-bold mt-3 mb-2">{selectedItem.title}</h2>
                <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>{selectedItem.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
