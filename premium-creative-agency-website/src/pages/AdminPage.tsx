import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Package, Image, Users, Settings, BarChart3,
  Plus, Trash2, Edit3, Check, X, Send, ChevronDown, ChevronUp,
  DollarSign, TrendingUp, ShoppingCart, Eye
} from 'lucide-react';
import { useStore, type Order, type PortfolioItem } from '../store/useStore';

type Tab = 'overview' | 'orders' | 'portfolio' | 'services' | 'users' | 'settings';

export default function AdminPage() {
  const {
    theme, currentUser, orders, portfolio, services, users,
    updateOrderStatus, addMessage, addPortfolioItem, removePortfolioItem,
    removeService
  } = useStore();
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('overview');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [adminMsg, setAdminMsg] = useState('');
  const [showAddPortfolio, setShowAddPortfolio] = useState(false);
  const [newPortfolio, setNewPortfolio] = useState<Omit<PortfolioItem, 'id'>>({
    title: '', category: 'video', image: '', description: ''
  });

  if (!currentUser || currentUser.role !== 'admin') {
    navigate('/auth');
    return null;
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.price, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const activeOrders = orders.filter(o => o.status === 'in-progress').length;

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
    { key: 'orders', label: 'Orders', icon: <Package size={18} /> },
    { key: 'portfolio', label: 'Portfolio', icon: <Image size={18} /> },
    { key: 'services', label: 'Services', icon: <Settings size={18} /> },
    { key: 'users', label: 'Users', icon: <Users size={18} /> },
    { key: 'settings', label: 'Analytics', icon: <BarChart3 size={18} /> },
  ];

  const inputClass = `w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all ${
    isDark
      ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600'
      : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
  }`;

  const cardClass = `p-6 rounded-xl border ${
    isDark ? 'bg-surface-card border-border-dark' : 'bg-white border-gray-200'
  }`;

  const statusOptions: Order['status'][] = ['pending', 'in-progress', 'delivered', 'revision'];
  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-500/10 text-yellow-500',
    'in-progress': 'bg-blue-500/10 text-blue-500',
    delivered: 'bg-green-500/10 text-green-500',
    revision: 'bg-orange-500/10 text-orange-500',
  };

  const handleAddPortfolio = () => {
    if (!newPortfolio.title || !newPortfolio.image) return;
    addPortfolioItem(newPortfolio);
    setNewPortfolio({ title: '', category: 'video', image: '', description: '' });
    setShowAddPortfolio(false);
  };

  const handleSendAdminMsg = (orderId: string) => {
    if (!adminMsg.trim()) return;
    addMessage(orderId, 'Rubaboi Admin', adminMsg.trim());
    setAdminMsg('');
  };

  return (
    <div className="min-h-screen">
      <section className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-heading text-3xl font-bold">
                Admin <span className="text-gradient">Dashboard</span>
              </h1>
              <p className={`text-sm mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                Manage your creative agency
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar */}
            <div className="lg:w-56 shrink-0">
              <nav className={`p-2 rounded-xl border ${
                isDark ? 'bg-surface-card border-border-dark' : 'bg-white border-gray-200'
              }`}>
                <div className="flex lg:flex-col gap-1 overflow-x-auto">
                  {tabs.map(t => (
                    <button
                      key={t.key}
                      onClick={() => setTab(t.key)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                        tab === t.key
                          ? 'bg-neon text-white'
                          : isDark
                            ? 'text-gray-400 hover:text-white hover:bg-white/5'
                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {t.icon}
                      {t.label}
                    </button>
                  ))}
                </div>
              </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Overview */}
              {tab === 'overview' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                      { label: 'Total Revenue', value: `$${totalRevenue}`, icon: <DollarSign size={20} />, color: 'text-green-500', bg: 'bg-green-500/10' },
                      { label: 'Total Orders', value: orders.length, icon: <ShoppingCart size={20} />, color: 'text-neon', bg: 'bg-neon/10' },
                      { label: 'Pending', value: pendingOrders, icon: <Package size={20} />, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
                      { label: 'Active', value: activeOrders, icon: <TrendingUp size={20} />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                    ].map(stat => (
                      <div key={stat.label} className={cardClass}>
                        <div className="flex items-center justify-between mb-3">
                          <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center ${stat.color}`}>
                            {stat.icon}
                          </div>
                        </div>
                        <div className="text-2xl font-heading font-bold">{stat.value}</div>
                        <div className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid lg:grid-cols-2 gap-6">
                    <div className={cardClass}>
                      <h3 className="font-heading font-bold mb-4">Recent Orders</h3>
                      {orders.length === 0 ? (
                        <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>No orders yet</p>
                      ) : (
                        <div className="space-y-2">
                          {orders.slice(-5).reverse().map(o => (
                            <div key={o.id} className={`flex items-center justify-between p-3 rounded-lg ${
                              isDark ? 'bg-surface-dark' : 'bg-gray-50'
                            }`}>
                              <div>
                                <div className="text-sm font-medium">{o.serviceName}</div>
                                <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                                  ${o.price} • {new Date(o.date).toLocaleDateString()}
                                </div>
                              </div>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[o.status]}`}>
                                {o.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className={cardClass}>
                      <h3 className="font-heading font-bold mb-4">Quick Stats</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Users</span>
                          <span className="font-bold">{users.length}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Portfolio Items</span>
                          <span className="font-bold">{portfolio.length}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Active Services</span>
                          <span className="font-bold">{services.length}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Completion Rate</span>
                          <span className="font-bold text-green-500">
                            {orders.length > 0
                              ? Math.round((orders.filter(o => o.status === 'delivered').length / orders.length) * 100)
                              : 0}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Avg. Order Value</span>
                          <span className="font-bold">
                            ${orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Orders */}
              {tab === 'orders' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="font-heading text-xl font-bold mb-4">Manage Orders</h2>
                  {orders.length === 0 ? (
                    <div className={`${cardClass} text-center py-10`}>
                      <Package size={40} className={`mx-auto mb-3 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                      <p className={isDark ? 'text-gray-500' : 'text-gray-500'}>No orders yet</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {orders.map(order => {
                        const user = users.find(u => u.id === order.userId);
                        const isExpanded = expandedOrder === order.id;
                        return (
                          <div key={order.id} className={cardClass}>
                            <button
                              onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                              className="w-full flex items-start justify-between gap-4 text-left"
                            >
                              <div>
                                <h3 className="font-semibold">{order.serviceName}</h3>
                                <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                                  {user?.name || 'Unknown'} • {order.tier} • ${order.price} • {new Date(order.date).toLocaleDateString()}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                                  {order.status}
                                </span>
                                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                              </div>
                            </button>

                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className={`mt-4 pt-4 border-t ${isDark ? 'border-border-dark' : 'border-gray-200'}`}
                              >
                                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                                  <div>
                                    <label className={`text-xs font-medium ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Instructions</label>
                                    <p className="text-sm mt-1">{order.instructions || 'No instructions provided'}</p>
                                  </div>
                                  <div>
                                    <label className={`text-xs font-medium ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Files</label>
                                    {order.files.length > 0 ? (
                                      <ul className="mt-1 space-y-1">
                                        {order.files.map((f, i) => (
                                          <li key={i} className="text-sm text-neon truncate">{f}</li>
                                        ))}
                                      </ul>
                                    ) : (
                                      <p className="text-sm mt-1 text-gray-500">No files</p>
                                    )}
                                  </div>
                                </div>

                                {/* Status Update */}
                                <div className="mb-4">
                                  <label className={`text-xs font-medium block mb-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                                    Update Status
                                  </label>
                                  <div className="flex flex-wrap gap-2">
                                    {statusOptions.map(s => (
                                      <button
                                        key={s}
                                        onClick={() => updateOrderStatus(order.id, s)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                                          order.status === s
                                            ? 'bg-neon text-white'
                                            : isDark
                                              ? 'bg-surface-dark border border-border-dark hover:border-neon/20'
                                              : 'bg-gray-100 border border-gray-200 hover:border-neon/20'
                                        }`}
                                      >
                                        {s}
                                      </button>
                                    ))}
                                  </div>
                                </div>

                                {/* Messages */}
                                <div>
                                  <label className={`text-xs font-medium block mb-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                                    Messages ({order.messages.length})
                                  </label>
                                  <div className={`h-32 overflow-y-auto mb-2 space-y-1.5 p-3 rounded-lg ${
                                    isDark ? 'bg-surface-dark' : 'bg-gray-50'
                                  }`}>
                                    {order.messages.map((msg, i) => (
                                      <div key={i} className={`p-2 rounded text-xs ${
                                        msg.sender === 'Rubaboi Admin'
                                          ? 'bg-neon/10 text-neon ml-6'
                                          : isDark ? 'bg-surface-card mr-6' : 'bg-white mr-6'
                                      }`}>
                                        <span className="font-semibold">{msg.sender}:</span>{' '}
                                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{msg.text}</span>
                                      </div>
                                    ))}
                                  </div>
                                  <div className="flex gap-2">
                                    <input
                                      type="text"
                                      value={expandedOrder === order.id ? adminMsg : ''}
                                      onChange={e => setAdminMsg(e.target.value)}
                                      onKeyDown={e => e.key === 'Enter' && handleSendAdminMsg(order.id)}
                                      className={inputClass}
                                      placeholder="Reply to client..."
                                    />
                                    <button
                                      onClick={() => handleSendAdminMsg(order.id)}
                                      className="px-4 rounded-xl bg-neon text-white hover:bg-neon-light transition-all"
                                    >
                                      <Send size={16} />
                                    </button>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              )}

              {/* Portfolio */}
              {tab === 'portfolio' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-heading text-xl font-bold">Portfolio Items</h2>
                    <button
                      onClick={() => setShowAddPortfolio(!showAddPortfolio)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neon text-white text-sm font-semibold hover:bg-neon-light transition-all"
                    >
                      <Plus size={16} />
                      Add Item
                    </button>
                  </div>

                  {showAddPortfolio && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`${cardClass} mb-6`}
                    >
                      <h3 className="font-semibold mb-4">Add Portfolio Item</h3>
                      <div className="grid sm:grid-cols-2 gap-3 mb-3">
                        <input
                          type="text"
                          value={newPortfolio.title}
                          onChange={e => setNewPortfolio({ ...newPortfolio, title: e.target.value })}
                          className={inputClass}
                          placeholder="Project Title"
                        />
                        <select
                          value={newPortfolio.category}
                          onChange={e => setNewPortfolio({ ...newPortfolio, category: e.target.value as PortfolioItem['category'] })}
                          className={inputClass}
                        >
                          <option value="video">Video</option>
                          <option value="graphics">Graphics</option>
                          <option value="ads">Ads</option>
                          <option value="social">Social Media</option>
                        </select>
                      </div>
                      <input
                        type="text"
                        value={newPortfolio.image}
                        onChange={e => setNewPortfolio({ ...newPortfolio, image: e.target.value })}
                        className={`${inputClass} mb-3`}
                        placeholder="Image URL"
                      />
                      <textarea
                        value={newPortfolio.description}
                        onChange={e => setNewPortfolio({ ...newPortfolio, description: e.target.value })}
                        className={`${inputClass} mb-3`}
                        rows={2}
                        placeholder="Description"
                      />
                      <div className="flex gap-2">
                        <button onClick={handleAddPortfolio} className="px-4 py-2 rounded-xl bg-neon text-white text-sm font-semibold hover:bg-neon-light transition-all">
                          <Check size={16} className="inline mr-1" /> Save
                        </button>
                        <button onClick={() => setShowAddPortfolio(false)} className="px-4 py-2 rounded-xl bg-red-500/10 text-red-400 text-sm font-semibold hover:bg-red-500/20 transition-all">
                          <X size={16} className="inline mr-1" /> Cancel
                        </button>
                      </div>
                    </motion.div>
                  )}

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {portfolio.map(item => (
                      <div key={item.id} className={`${cardClass} overflow-hidden`}>
                        <img src={item.image} alt={item.title} className="w-full aspect-video object-cover rounded-lg mb-3" />
                        <h3 className="font-semibold text-sm">{item.title}</h3>
                        <p className={`text-xs mt-0.5 capitalize ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{item.category}</p>
                        <button
                          onClick={() => removePortfolioItem(item.id)}
                          className="mt-3 flex items-center gap-1 text-xs text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={12} /> Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Services */}
              {tab === 'services' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="font-heading text-xl font-bold mb-4">Manage Services</h2>
                  <div className="space-y-3">
                    {services.map(service => (
                      <div key={service.id} className={cardClass}>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold">{service.title}</h3>
                            <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                              {service.category} • {service.tiers.length} tiers • From ${service.tiers[0].price}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button className="p-2 rounded-lg bg-neon/10 text-neon hover:bg-neon/20 transition-all">
                              <Edit3 size={14} />
                            </button>
                            <button
                              onClick={() => removeService(service.id)}
                              className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          {service.tiers.map(tier => (
                            <span key={tier.name} className={`px-3 py-1 rounded-lg text-xs ${
                              isDark ? 'bg-surface-dark' : 'bg-gray-100'
                            }`}>
                              {tier.name}: ${tier.price}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Users */}
              {tab === 'users' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="font-heading text-xl font-bold mb-4">Registered Users</h2>
                  <div className="space-y-3">
                    {users.map(user => (
                      <div key={user.id} className={`${cardClass} flex items-center justify-between`}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon to-cyan flex items-center justify-center text-white font-bold text-sm">
                            {user.avatar}
                          </div>
                          <div>
                            <div className="font-semibold text-sm">{user.name}</div>
                            <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{user.email}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            user.role === 'admin' ? 'bg-neon/10 text-neon' : isDark ? 'bg-surface-dark text-gray-400' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {user.role}
                          </span>
                          <span className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                            Joined {user.joined}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Analytics */}
              {tab === 'settings' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="font-heading text-xl font-bold mb-4">Analytics Overview</h2>

                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    <div className={cardClass}>
                      <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <Eye size={16} className="text-neon" /> Traffic Simulation
                      </h3>
                      <div className="space-y-3">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                          const value = [65, 80, 45, 90, 70, 55, 85][i];
                          return (
                            <div key={day} className="flex items-center gap-3">
                              <span className={`w-8 text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{day}</span>
                              <div className={`flex-1 h-6 rounded-lg overflow-hidden ${isDark ? 'bg-surface-dark' : 'bg-gray-100'}`}>
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${value}%` }}
                                  transition={{ delay: i * 0.1, duration: 0.5 }}
                                  className="h-full rounded-lg bg-gradient-to-r from-neon to-cyan"
                                />
                              </div>
                              <span className="text-xs font-medium w-8">{value}%</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className={cardClass}>
                      <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <DollarSign size={16} className="text-green-500" /> Revenue by Service
                      </h3>
                      <div className="space-y-3">
                        {services.slice(0, 5).map((service, i) => {
                          const serviceOrders = orders.filter(o => o.serviceId === service.id);
                          const revenue = serviceOrders.reduce((sum, o) => sum + o.price, 0);
                          const maxRevenue = Math.max(totalRevenue, 1);
                          return (
                            <div key={service.id}>
                              <div className="flex justify-between mb-1">
                                <span className="text-xs truncate mr-2">{service.title}</span>
                                <span className="text-xs font-medium">${revenue}</span>
                              </div>
                              <div className={`h-3 rounded-full overflow-hidden ${isDark ? 'bg-surface-dark' : 'bg-gray-100'}`}>
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${Math.max((revenue / maxRevenue) * 100, 3)}%` }}
                                  transition={{ delay: i * 0.1, duration: 0.5 }}
                                  className="h-full rounded-full bg-gradient-to-r from-neon to-cyan"
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className={cardClass}>
                    <h3 className="font-semibold mb-4">Order Status Distribution</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {statusOptions.map(status => {
                        const count = orders.filter(o => o.status === status).length;
                        const pct = orders.length > 0 ? Math.round((count / orders.length) * 100) : 0;
                        return (
                          <div key={status} className="text-center">
                            <div className={`text-3xl font-heading font-bold mb-1 ${statusColors[status].split(' ')[1]}`}>
                              {count}
                            </div>
                            <div className={`text-xs capitalize ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                              {status.replace('-', ' ')} ({pct}%)
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
