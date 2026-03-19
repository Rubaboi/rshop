import { motion } from 'framer-motion';
import { Sparkles, Target, Eye, Heart } from 'lucide-react';
import { useStore } from '../store/useStore';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6 },
};

const tools = [
  { name: 'After Effects', color: '#9999FF' },
  { name: 'Premiere Pro', color: '#9999FF' },
  { name: 'DaVinci Resolve', color: '#FF6B6B' },
  { name: 'Photoshop', color: '#31A8FF' },
  { name: 'Illustrator', color: '#FF9A00' },
  { name: 'Figma', color: '#A259FF' },
  { name: 'Cinema 4D', color: '#1DA1F2' },
  { name: 'Blender', color: '#F5792A' },
];

export default function AboutPage() {
  const { theme } = useStore();
  const isDark = theme === 'dark';

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className={`py-24 lg:py-32 relative noise-overlay ${isDark ? 'bg-gradient-hero' : 'bg-gradient-hero-light'}`}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-neon/10 rounded-full blur-3xl animate-float" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4 ${
              isDark ? 'bg-neon/10 text-neon' : 'bg-neon/10 text-neon-dark'
            }`}
          >
            <Sparkles size={12} /> ABOUT US
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold mb-6"
          >
            The Story of <span className="text-gradient">Rubaboi</span>
          </motion.h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp}>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6">
                Born from a passion for <span className="text-gradient">visual storytelling</span>
              </h2>
              <div className={`space-y-4 text-lg leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                <p>
                  Rubaboi started as a one-person operation fueled by an obsession with creating stunning visual content.
                  What began as editing videos for fun quickly evolved into a full-fledged creative studio.
                </p>
                <p>
                  Today, we serve content creators, brands, and businesses worldwide, delivering premium
                  video editing and graphic design that doesn't just look good — it drives results.
                </p>
                <p>
                  Our philosophy is simple: every frame matters, every pixel counts, and every project
                  deserves our absolute best. We don't just edit — we craft visual experiences.
                </p>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              className={`rounded-2xl p-10 border ${
                isDark ? 'bg-surface-card border-border-dark' : 'bg-white border-gray-200 shadow-lg'
              }`}
            >
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-neon/10 flex items-center justify-center shrink-0">
                    <Target size={22} className="text-neon" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg mb-1">Our Mission</h3>
                    <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      To democratize premium creative services, making world-class video editing and
                      design accessible to creators and brands of all sizes.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center shrink-0">
                    <Eye size={22} className="text-cyan" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg mb-1">Our Vision</h3>
                    <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      To be the most trusted creative partner for content creators and brands globally,
                      known for unmatched quality and innovation.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                    <Heart size={22} className="text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg mb-1">Our Values</h3>
                    <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      Quality over quantity. Creativity over convention. Relationships over transactions.
                      Every project is personal.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className={`py-24 lg:py-32 ${isDark ? 'bg-surface-card' : 'bg-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Tools & <span className="text-gradient">Technology</span>
            </h2>
            <p className={`max-w-2xl mx-auto ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
              We use industry-leading software to deliver professional-grade results.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className={`group p-6 rounded-2xl border text-center transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? 'bg-surface-dark border-border-dark hover:border-neon/30'
                    : 'bg-white border-gray-200 hover:border-neon/30 hover:shadow-lg'
                }`}
              >
                <div
                  className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center text-2xl font-heading font-bold text-white"
                  style={{ backgroundColor: tool.color + '20', color: tool.color }}
                >
                  {tool.name.charAt(0)}
                </div>
                <span className="font-medium text-sm">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Our <span className="text-gradient">Journey</span>
            </h2>
          </motion.div>

          <div className="space-y-8">
            {[
              { year: '2020', title: 'The Beginning', desc: 'Started editing videos as a passion project, learning the craft from scratch.' },
              { year: '2021', title: 'First Clients', desc: 'Landed first paying clients and built a reputation for quality work.' },
              { year: '2022', title: 'Studio Launch', desc: 'Officially launched Rubaboi as a creative agency with a growing team.' },
              { year: '2023', title: 'Going Global', desc: 'Expanded to serve clients worldwide with premium services.' },
              { year: '2024', title: 'Award Recognition', desc: 'Recognized for excellence in creative design and video production.' },
              { year: '2025', title: 'The Future', desc: 'Continuing to push boundaries with AI-powered creative tools and innovation.' },
            ].map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex gap-6"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-neon/10 flex items-center justify-center text-neon font-heading font-bold text-sm shrink-0">
                    {item.year.slice(2)}
                  </div>
                  {i < 5 && <div className={`w-0.5 flex-1 mt-2 ${isDark ? 'bg-border-dark' : 'bg-gray-200'}`} />}
                </div>
                <div className={`pb-8 ${i < 5 ? '' : ''}`}>
                  <span className="text-neon text-sm font-medium">{item.year}</span>
                  <h3 className="font-heading text-lg font-semibold mt-1">{item.title}</h3>
                  <p className={`text-sm mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
