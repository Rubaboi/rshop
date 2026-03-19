import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Clock, CheckCircle, MessageSquare, Send, Download, Plus, AlertCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function DashboardPage() {
  const { theme, currentUser, orders, addMessage } = useStore();
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  if (!currentUser) {
    navigate('/auth');
    return null;
  }

  const userOrders = orders.filter(o => o.userId === currentUser.id);
  const activeOrder = orders.find(o => o.id === selectedOrder);

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-500/10 text-yellow-500',
    'in-progress': 'bg-blue-500/10 text-blue-500',
    delivered: 'bg-green-500/10 text-green-500',
    revision: 'bg-orange-500/10 text-orange-500',
  };

  const statusIcons: Record<string, React.ReactNode> = {
    pending: <Clock size={14} />,
    'in-progress': <Package size={14} />,
    delivered: <CheckCircle size={14} />,
    revision: <AlertCircle size={14} />,
  };

  const handleSendMessage = () => {
    if (!message.trim() || !selectedOrder) return;
    addMessage(selectedOrder, currentUser.name, message.trim());
    setMessage('');
  };

  return (
    <div className="min-h-screen">
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="font-heading text-3xl font-bold">
                Welcome, <span className="text-gradient">{currentUser.name.split(' ')[0]}</span>
              </h1>
              <p className={`text-sm mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                Manage your orders and track progress
              </p>
            </div>
            <Link
              to="/services"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neon text-white text-sm font-semibold hover:bg-neon-light transition-all"
            >
              <Plus size={16} />
              New Order
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { label: 'Total Orders', value: userOrders.length, color: 'text-neon' },
              { label: 'In Progress', value: userOrders.filter(o => o.status === 'in-progress').length, color: 'text-blue-500' },
              { label: 'Delivered', value: userOrders.filter(o => o.status === 'delivered').length, color: 'text-green-500' },
              { label: 'Total Spent', value: `$${userOrders.reduce((sum, o) => sum + o.price, 0)}`, color: 'text-cyan' },
            ].map(stat => (
              <div
                key={stat.label}
                className={`p-5 rounded-xl border ${
                  isDark ? 'bg-surface-card border-border-dark' : 'bg-white border-gray-200'
                }`}
              >
                <div className={`text-2xl font-heading font-bold ${stat.color}`}>{stat.value}</div>
                <div className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Orders List */}
            <div className="lg:col-span-2">
              <h2 className="font-heading text-xl font-bold mb-4">Your Orders</h2>
              {userOrders.length === 0 ? (
                <div className={`p-10 rounded-xl border text-center ${
                  isDark ? 'bg-surface-card border-border-dark' : 'bg-white border-gray-200'
                }`}>
                  <Package size={40} className={`mx-auto mb-3 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                  <p className={`mb-4 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>No orders yet</p>
                  <Link to="/services" className="text-neon text-sm font-semibold hover:underline">
                    Browse Services →
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {userOrders.map(order => (
                    <motion.button
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={() => setSelectedOrder(order.id)}
                      className={`w-full text-left p-5 rounded-xl border transition-all duration-300 ${
                        selectedOrder === order.id
                          ? 'border-neon bg-neon/5'
                          : isDark
                            ? 'bg-surface-card border-border-dark hover:border-neon/20'
                            : 'bg-white border-gray-200 hover:border-neon/20'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-semibold text-sm">{order.serviceName}</h3>
                          <p className={`text-xs mt-0.5 capitalize ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                            {order.tier} Package • ${order.price}
                          </p>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                          {statusIcons[order.status]}
                          {order.status.replace('-', ' ')}
                        </span>
                      </div>
                      <div className={`text-xs mt-2 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                        {new Date(order.date).toLocaleDateString()}
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}
            </div>

            {/* Order Detail / Chat */}
            <div>
              {activeOrder ? (
                <div className={`p-6 rounded-xl border sticky top-24 ${
                  isDark ? 'bg-surface-card border-border-dark' : 'bg-white border-gray-200'
                }`}>
                  <h3 className="font-heading font-bold mb-1">{activeOrder.serviceName}</h3>
                  <div className={`text-xs capitalize mb-4 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {activeOrder.tier} • ${activeOrder.price}
                  </div>

                  {/* Status */}
                  <div className="mb-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium ${statusColors[activeOrder.status]}`}>
                      {statusIcons[activeOrder.status]}
                      {activeOrder.status.replace('-', ' ')}
                    </span>
                  </div>

                  {/* Progress */}
                  <div className="mb-6">
                    <div className="flex gap-1 mb-2">
                      {['pending', 'in-progress', 'delivered'].map((s, i) => (
                        <div key={s} className={`flex-1 h-1.5 rounded-full ${
                          ['pending', 'in-progress', 'delivered'].indexOf(activeOrder.status) >= i
                            ? 'bg-neon'
                            : isDark ? 'bg-border-dark' : 'bg-gray-200'
                        }`} />
                      ))}
                    </div>
                  </div>

                  {activeOrder.status === 'delivered' && (
                    <button className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-green-500/10 text-green-500 text-sm font-semibold mb-4">
                      <Download size={16} />
                      Download Files
                    </button>
                  )}

                  {/* Messages */}
                  <h4 className="font-semibold text-sm mb-3">Messages</h4>
                  <div className={`h-48 overflow-y-auto mb-3 space-y-2 p-3 rounded-lg ${
                    isDark ? 'bg-surface-dark' : 'bg-gray-50'
                  }`}>
                    {activeOrder.messages.length === 0 ? (
                      <p className={`text-xs text-center py-8 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                        No messages yet
                      </p>
                    ) : (
                      activeOrder.messages.map((msg, i) => (
                        <div key={i} className={`p-2 rounded-lg text-xs ${
                          msg.sender === currentUser.name
                            ? 'bg-neon/10 text-neon ml-4'
                            : isDark ? 'bg-surface-card mr-4' : 'bg-white mr-4'
                        }`}>
                          <div className="font-semibold mb-0.5">{msg.sender}</div>
                          <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>{msg.text}</div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                      className={`flex-1 px-3 py-2 rounded-lg border text-sm outline-none focus:border-neon transition-all ${
                        isDark ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600' : 'bg-gray-50 border-gray-200'
                      }`}
                      placeholder="Type a message..."
                    />
                    <button onClick={handleSendMessage} className="p-2 rounded-lg bg-neon text-white hover:bg-neon-light transition-all">
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className={`p-8 rounded-xl border text-center ${
                  isDark ? 'bg-surface-card border-border-dark' : 'bg-white border-gray-200'
                }`}>
                  <MessageSquare size={30} className={`mx-auto mb-3 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                  <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    Select an order to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
