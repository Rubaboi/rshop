import { create } from 'zustand';

export interface Service {
  id: string;
  title: string;
  category: 'video' | 'design';
  description: string;
  icon: string;
  tiers: {
    name: string;
    price: number;
    features: string[];
  }[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'video' | 'graphics' | 'ads' | 'social';
  image: string;
  description: string;
}

export interface Order {
  id: string;
  userId: string;
  serviceId: string;
  serviceName: string;
  tier: string;
  status: 'pending' | 'in-progress' | 'delivered' | 'revision';
  instructions: string;
  files: string[];
  price: number;
  date: string;
  messages: { sender: string; text: string; date: string }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  avatar: string;
  joined: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
}

interface AppState {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  currentUser: User | null;
  users: User[];
  services: Service[];
  portfolio: PortfolioItem[];
  orders: Order[];
  testimonials: Testimonial[];
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (name: string, email: string, password: string) => boolean;
  addOrder: (order: Omit<Order, 'id' | 'date'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  addMessage: (orderId: string, sender: string, text: string) => void;
  addPortfolioItem: (item: Omit<PortfolioItem, 'id'>) => void;
  removePortfolioItem: (id: string) => void;
  updateService: (id: string, service: Partial<Service>) => void;
  addService: (service: Omit<Service, 'id'>) => void;
  removeService: (id: string) => void;
}

const defaultServices: Service[] = [
  {
    id: '1',
    title: 'YouTube Video Editing',
    category: 'video',
    description: 'Professional editing for YouTube content creators. Cuts, transitions, color grading, sound design, and motion graphics.',
    icon: 'Film',
    tiers: [
      { name: 'Basic', price: 99, features: ['Up to 10 min video', 'Basic cuts & transitions', 'Background music', '2 revisions', '3-day delivery'] },
      { name: 'Standard', price: 199, features: ['Up to 20 min video', 'Advanced transitions', 'Color grading', 'Sound design', '4 revisions', '2-day delivery'] },
      { name: 'Premium', price: 399, features: ['Unlimited duration', 'Cinematic editing', 'Motion graphics', 'Full color grade', 'Unlimited revisions', '24hr delivery'] },
    ],
  },
  {
    id: '2',
    title: 'Ad & Commercial Editing',
    category: 'video',
    description: 'High-impact video ads for social media and digital platforms. Optimized for engagement and conversion.',
    icon: 'Clapperboard',
    tiers: [
      { name: 'Basic', price: 149, features: ['15-30 sec ad', 'Basic editing', 'Text overlays', '2 revisions'] },
      { name: 'Standard', price: 299, features: ['30-60 sec ad', 'Motion graphics', 'Sound design', 'Color grading', '3 revisions'] },
      { name: 'Premium', price: 599, features: ['Multiple ad variants', 'Advanced VFX', 'A/B versions', 'Platform optimization', 'Unlimited revisions'] },
    ],
  },
  {
    id: '3',
    title: 'Cinematic Video Production',
    category: 'video',
    description: 'Film-grade editing with cinematic color grading, VFX, and professional sound design for premium content.',
    icon: 'Camera',
    tiers: [
      { name: 'Basic', price: 299, features: ['Up to 5 min', 'Cinematic color grade', 'Basic VFX', '3 revisions'] },
      { name: 'Standard', price: 499, features: ['Up to 15 min', 'Advanced color grade', 'Motion graphics', 'Sound design', '5 revisions'] },
      { name: 'Premium', price: 999, features: ['Unlimited duration', 'Full VFX suite', 'Original score', 'DCP delivery', 'Unlimited revisions'] },
    ],
  },
  {
    id: '4',
    title: 'Reels & Short-Form Content',
    category: 'video',
    description: 'Trendy, engaging short-form videos for Instagram Reels, TikTok, and YouTube Shorts.',
    icon: 'Smartphone',
    tiers: [
      { name: 'Basic', price: 49, features: ['1 reel/short', 'Trending transitions', 'Text overlays', '1 revision'] },
      { name: 'Standard', price: 129, features: ['3 reels/shorts', 'Custom effects', 'Sound sync', '2 revisions each'] },
      { name: 'Premium', price: 249, features: ['5 reels/shorts', 'Advanced effects', 'Brand consistency', 'Strategy consultation', 'Unlimited revisions'] },
    ],
  },
  {
    id: '5',
    title: 'Social Media Design',
    category: 'design',
    description: 'Eye-catching social media graphics, posts, stories, and banners that boost engagement.',
    icon: 'Palette',
    tiers: [
      { name: 'Basic', price: 79, features: ['5 post designs', 'Brand colors', '1 platform', '2 revisions'] },
      { name: 'Standard', price: 179, features: ['10 post designs', 'Stories included', 'Multi-platform', '3 revisions'] },
      { name: 'Premium', price: 349, features: ['20 post designs', 'Full content calendar', 'All platforms', 'Unlimited revisions'] },
    ],
  },
  {
    id: '6',
    title: 'Brand Identity Design',
    category: 'design',
    description: 'Complete brand identity packages including logos, color palettes, typography, and brand guidelines.',
    icon: 'Layers',
    tiers: [
      { name: 'Basic', price: 199, features: ['Logo design', 'Color palette', '3 concepts', '2 revisions'] },
      { name: 'Standard', price: 399, features: ['Logo + variations', 'Brand guidelines', 'Business cards', 'Social templates', '4 revisions'] },
      { name: 'Premium', price: 799, features: ['Full brand identity', 'Complete guidelines', 'All collateral', 'Brand strategy', 'Unlimited revisions'] },
    ],
  },
  {
    id: '7',
    title: 'Thumbnail Design',
    category: 'design',
    description: 'Click-worthy YouTube thumbnails designed to maximize CTR and attract viewers.',
    icon: 'Image',
    tiers: [
      { name: 'Basic', price: 25, features: ['1 thumbnail', 'Custom design', '1 revision', '24hr delivery'] },
      { name: 'Standard', price: 59, features: ['3 thumbnails', 'A/B variants', '2 revisions each', '12hr delivery'] },
      { name: 'Premium', price: 99, features: ['5 thumbnails', 'Brand consistency', 'CTR optimization', 'Unlimited revisions', 'Same day delivery'] },
    ],
  },
];

const defaultPortfolio: PortfolioItem[] = [
  { id: '1', title: 'Urban Cinematic Reel', category: 'video', image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&h=400&fit=crop', description: 'A cinematic urban exploration video with dynamic transitions.' },
  { id: '2', title: 'Tech Product Launch', category: 'ads', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=400&fit=crop', description: 'High-energy product launch ad for a tech startup.' },
  { id: '3', title: 'Brand Identity — Luxe Co', category: 'graphics', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=400&fit=crop', description: 'Complete brand identity for a luxury fashion brand.' },
  { id: '4', title: 'Instagram Campaign', category: 'social', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop', description: 'Social media campaign design for lifestyle brand.' },
  { id: '5', title: 'Music Video Edit', category: 'video', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop', description: 'High-energy music video with VFX and color grading.' },
  { id: '6', title: 'E-Commerce Ads', category: 'ads', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop', description: 'Converting ad creatives for e-commerce brands.' },
  { id: '7', title: 'YouTube Thumbnails Pack', category: 'graphics', image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&h=400&fit=crop', description: 'Custom thumbnail designs optimized for CTR.' },
  { id: '8', title: 'Social Media Kit', category: 'social', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&h=400&fit=crop', description: 'Complete social media design kit for fitness brand.' },
];

const defaultTestimonials: Testimonial[] = [
  { id: '1', name: 'Alex Rivera', role: 'YouTuber • 2M Subscribers', text: 'Rubaboi transformed my channel completely. The editing quality is on another level — cinematic, clean, and always on time.', rating: 5, avatar: 'AR' },
  { id: '2', name: 'Sarah Chen', role: 'CEO, NovaBrand', text: 'The brand identity they created for us was phenomenal. Every detail was crafted with precision and creativity.', rating: 5, avatar: 'SC' },
  { id: '3', name: 'Marcus Johnson', role: 'Content Creator', text: 'Best investment I made for my content. The thumbnails alone doubled my click-through rate. Highly recommend!', rating: 5, avatar: 'MJ' },
  { id: '4', name: 'Emily Watson', role: 'Marketing Director', text: 'Their ad creatives consistently outperform everything else we\'ve tried. True professionals with an eye for detail.', rating: 5, avatar: 'EW' },
];

const defaultUsers: User[] = [
  { id: 'admin-1', name: 'Rubaboi Admin', email: 'admin@rubaboi.com', password: 'admin123', role: 'admin', avatar: 'RA', joined: '2024-01-01' },
];

const loadState = <T>(key: string, defaultValue: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveState = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* ignore */ }
};

export const useStore = create<AppState>((set, get) => ({
  theme: loadState<'dark' | 'light'>('rubaboi-theme', 'dark'),
  toggleTheme: () => {
    const newTheme = get().theme === 'dark' ? 'light' : 'dark';
    saveState('rubaboi-theme', newTheme);
    set({ theme: newTheme });
  },
  currentUser: loadState<User | null>('rubaboi-current-user', null),
  users: loadState<User[]>('rubaboi-users', defaultUsers),
  services: loadState<Service[]>('rubaboi-services', defaultServices),
  portfolio: loadState<PortfolioItem[]>('rubaboi-portfolio', defaultPortfolio),
  orders: loadState<Order[]>('rubaboi-orders', []),
  testimonials: defaultTestimonials,
  login: (email, password) => {
    const user = get().users.find(u => u.email === email && u.password === password);
    if (user) {
      saveState('rubaboi-current-user', user);
      set({ currentUser: user });
      return true;
    }
    return false;
  },
  logout: () => {
    localStorage.removeItem('rubaboi-current-user');
    set({ currentUser: null });
  },
  register: (name, email, password) => {
    const exists = get().users.find(u => u.email === email);
    if (exists) return false;
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      password,
      role: 'user',
      avatar: name.split(' ').map(n => n[0]).join('').toUpperCase(),
      joined: new Date().toISOString().split('T')[0],
    };
    const users = [...get().users, newUser];
    saveState('rubaboi-users', users);
    saveState('rubaboi-current-user', newUser);
    set({ users, currentUser: newUser });
    return true;
  },
  addOrder: (order) => {
    const newOrder: Order = { ...order, id: `order-${Date.now()}`, date: new Date().toISOString() };
    const orders = [...get().orders, newOrder];
    saveState('rubaboi-orders', orders);
    set({ orders });
  },
  updateOrderStatus: (orderId, status) => {
    const orders = get().orders.map(o => o.id === orderId ? { ...o, status } : o);
    saveState('rubaboi-orders', orders);
    set({ orders });
  },
  addMessage: (orderId, sender, text) => {
    const orders = get().orders.map(o =>
      o.id === orderId
        ? { ...o, messages: [...o.messages, { sender, text, date: new Date().toISOString() }] }
        : o
    );
    saveState('rubaboi-orders', orders);
    set({ orders });
  },
  addPortfolioItem: (item) => {
    const newItem: PortfolioItem = { ...item, id: `portfolio-${Date.now()}` };
    const portfolio = [...get().portfolio, newItem];
    saveState('rubaboi-portfolio', portfolio);
    set({ portfolio });
  },
  removePortfolioItem: (id) => {
    const portfolio = get().portfolio.filter(p => p.id !== id);
    saveState('rubaboi-portfolio', portfolio);
    set({ portfolio });
  },
  updateService: (id, serviceUpdate) => {
    const services = get().services.map(s => s.id === id ? { ...s, ...serviceUpdate } : s);
    saveState('rubaboi-services', services);
    set({ services });
  },
  addService: (service) => {
    const newService: Service = { ...service, id: `service-${Date.now()}` };
    const services = [...get().services, newService];
    saveState('rubaboi-services', services);
    set({ services });
  },
  removeService: (id) => {
    const services = get().services.filter(s => s.id !== id);
    saveState('rubaboi-services', services);
    set({ services });
  },
}));
