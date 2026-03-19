import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Upload, CreditCard, ArrowLeft, ShoppingCart } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function OrderPage() {
  const { serviceId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { theme, services, currentUser, addOrder } = useStore();
  const isDark = theme === 'dark';

  const initialTier = searchParams.get('tier') || 'basic';

  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(serviceId || '');
  const [selectedTier, setSelectedTier] = useState(initialTier);
  const [instructions, setInstructions] = useState('');
  const [files, setFiles] = useState<string[]>([]);
  const [fileName, setFileName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderComplete, setOrderComplete] = useState(false);

  useEffect(() => {
    if (serviceId) setSelectedService(serviceId);
  }, [serviceId]);

  const currentService = services.find(s => s.id === selectedService);
  const currentTier = currentService?.tiers.find(t => t.name.toLowerCase() === selectedTier);

  const handleFileAdd = () => {
    if (fileName.trim()) {
      setFiles([...files, fileName.trim()]);
      setFileName('');
    }
  };

  const handleSubmit = () => {
    if (!currentUser) {
      navigate('/auth');
      return;
    }
    if (!currentService || !currentTier) return;

    addOrder({
      userId: currentUser.id,
      serviceId: currentService.id,
      serviceName: currentService.title,
      tier: selectedTier,
      status: 'pending',
      instructions,
      files,
      price: currentTier.price,
      messages: [],
    });
    setOrderComplete(true);
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`max-w-md w-full p-10 rounded-2xl border text-center ${
            isDark ? 'bg-surface-card border-border-dark' : 'bg-white border-gray-200'
          }`}
        >
          <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-green-500" />
          </div>
          <h2 className="font-heading text-2xl font-bold mb-3">Order Placed!</h2>
          <p className={`mb-8 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Your order has been received. We'll start working on it right away.
          </p>
          <div className="space-y-3">
            <Link
              to="/dashboard"
              className="block w-full py-3 rounded-xl bg-neon text-white font-semibold hover:bg-neon-light transition-all"
            >
              View Dashboard
            </Link>
            <Link
              to="/"
              className={`block w-full py-3 rounded-xl border font-semibold transition-all ${
                isDark ? 'border-border-dark hover:bg-white/5' : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className={`py-16 lg:py-20 relative noise-overlay ${isDark ? 'bg-gradient-hero' : 'bg-gradient-hero-light'}`}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4 ${
              isDark ? 'bg-neon/10 text-neon' : 'bg-neon/10 text-neon-dark'
            }`}
          >
            <ShoppingCart size={12} /> PLACE ORDER
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl sm:text-5xl font-bold mb-4"
          >
            Order a <span className="text-gradient">Service</span>
          </motion.h1>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {['Select Service', 'Details', 'Payment'].map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  step > i + 1
                    ? 'bg-green-500 text-white'
                    : step === i + 1
                      ? 'bg-neon text-white'
                      : isDark ? 'bg-surface-card text-gray-500 border border-border-dark' : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > i + 1 ? <Check size={14} /> : i + 1}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${
                  step === i + 1 ? (isDark ? 'text-white' : 'text-gray-900') : isDark ? 'text-gray-600' : 'text-gray-400'
                }`}>{label}</span>
                {i < 2 && <div className={`w-12 h-0.5 ${isDark ? 'bg-border-dark' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>

          <div className={`p-8 sm:p-10 rounded-2xl border ${
            isDark ? 'bg-surface-card border-border-dark' : 'bg-white border-gray-200 shadow-lg'
          }`}>
            {/* Step 1: Select Service */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="font-heading text-xl font-bold mb-6">Choose a Service</h2>
                <div className="grid sm:grid-cols-2 gap-3 mb-8">
                  {services.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedService(s.id)}
                      className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                        selectedService === s.id
                          ? 'border-neon bg-neon/5'
                          : isDark
                            ? 'border-border-dark hover:border-neon/20'
                            : 'border-gray-200 hover:border-neon/20'
                      }`}
                    >
                      <div className="font-semibold text-sm">{s.title}</div>
                      <div className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        From ${s.tiers[0].price}
                      </div>
                    </button>
                  ))}
                </div>

                {currentService && (
                  <>
                    <h3 className="font-heading font-semibold mb-4">Select Package</h3>
                    <div className="grid sm:grid-cols-3 gap-3 mb-8">
                      {currentService.tiers.map(tier => (
                        <button
                          key={tier.name}
                          onClick={() => setSelectedTier(tier.name.toLowerCase())}
                          className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                            selectedTier === tier.name.toLowerCase()
                              ? 'border-neon bg-neon/5'
                              : isDark
                                ? 'border-border-dark hover:border-neon/20'
                                : 'border-gray-200 hover:border-neon/20'
                          }`}
                        >
                          <div className="font-semibold text-sm">{tier.name}</div>
                          <div className="text-xl font-heading font-bold text-gradient mt-1">${tier.price}</div>
                          <ul className="mt-2 space-y-1">
                            {tier.features.slice(0, 3).map(f => (
                              <li key={f} className={`text-xs flex items-center gap-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                                <Check size={10} className="text-cyan" /> {f}
                              </li>
                            ))}
                          </ul>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                <button
                  onClick={() => setStep(2)}
                  disabled={!selectedService || !selectedTier}
                  className="w-full py-3 rounded-xl bg-neon text-white font-semibold hover:bg-neon-light transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {/* Step 2: Details */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <button onClick={() => setStep(1)} className="flex items-center gap-1 text-sm text-neon mb-6">
                  <ArrowLeft size={14} /> Back
                </button>
                <h2 className="font-heading text-xl font-bold mb-6">Project Details</h2>

                <div className="mb-6">
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Instructions & Brief
                  </label>
                  <textarea
                    value={instructions}
                    onChange={e => setInstructions(e.target.value)}
                    rows={5}
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-neon focus:ring-1 focus:ring-neon resize-none transition-all ${
                      isDark
                        ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600'
                        : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                    }`}
                    placeholder="Describe your project, style preferences, references, etc."
                  />
                </div>

                <div className="mb-6">
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    File References (paste links)
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={fileName}
                      onChange={e => setFileName(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleFileAdd())}
                      className={`flex-1 px-4 py-3 rounded-xl border text-sm outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all ${
                        isDark
                          ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600'
                          : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                      }`}
                      placeholder="https://drive.google.com/..."
                    />
                    <button
                      onClick={handleFileAdd}
                      type="button"
                      className="px-4 py-3 rounded-xl bg-neon/10 text-neon hover:bg-neon/20 transition-all"
                    >
                      <Upload size={18} />
                    </button>
                  </div>
                  {files.length > 0 && (
                    <div className="space-y-2">
                      {files.map((f, i) => (
                        <div key={i} className={`flex items-center justify-between px-4 py-2 rounded-lg text-sm ${
                          isDark ? 'bg-surface-dark' : 'bg-gray-50'
                        }`}>
                          <span className="truncate">{f}</span>
                          <button onClick={() => setFiles(files.filter((_, j) => j !== i))} className="text-red-400 text-xs ml-2">
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setStep(3)}
                  className="w-full py-3 rounded-xl bg-neon text-white font-semibold hover:bg-neon-light transition-all"
                >
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <button onClick={() => setStep(2)} className="flex items-center gap-1 text-sm text-neon mb-6">
                  <ArrowLeft size={14} /> Back
                </button>
                <h2 className="font-heading text-xl font-bold mb-6">Payment</h2>

                {/* Order Summary */}
                <div className={`p-6 rounded-xl border mb-6 ${
                  isDark ? 'bg-surface-dark border-border-dark' : 'bg-gray-50 border-gray-200'
                }`}>
                  <h3 className="font-semibold mb-3">Order Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Service</span>
                      <span className="font-medium">{currentService?.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Package</span>
                      <span className="font-medium capitalize">{selectedTier}</span>
                    </div>
                    <div className={`flex justify-between pt-3 mt-3 border-t font-bold text-lg ${
                      isDark ? 'border-border-dark' : 'border-gray-200'
                    }`}>
                      <span>Total</span>
                      <span className="text-gradient">${currentTier?.price}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Payment Method</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { key: 'card', label: '💳 Card', desc: 'Visa, Mastercard' },
                      { key: 'paypal', label: '🅿️ PayPal', desc: 'Pay with PayPal' },
                    ].map(m => (
                      <button
                        key={m.key}
                        onClick={() => setPaymentMethod(m.key)}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          paymentMethod === m.key
                            ? 'border-neon bg-neon/5'
                            : isDark
                              ? 'border-border-dark hover:border-neon/20'
                              : 'border-gray-200 hover:border-neon/20'
                        }`}
                      >
                        <div className="font-semibold text-sm">{m.label}</div>
                        <div className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{m.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-3 mb-6">
                    <input
                      type="text"
                      placeholder="Card Number"
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-neon transition-all ${
                        isDark ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600' : 'bg-gray-50 border-gray-200'
                      }`}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input type="text" placeholder="MM/YY" className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-neon transition-all ${
                        isDark ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600' : 'bg-gray-50 border-gray-200'
                      }`} />
                      <input type="text" placeholder="CVC" className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-neon transition-all ${
                        isDark ? 'bg-surface-dark border-border-dark text-white placeholder-gray-600' : 'bg-gray-50 border-gray-200'
                      }`} />
                    </div>
                  </div>
                )}

                {!currentUser && (
                  <div className={`p-4 rounded-xl mb-6 ${isDark ? 'bg-yellow-500/10 text-yellow-400' : 'bg-yellow-50 text-yellow-700'} text-sm`}>
                    You need to <Link to="/auth" className="underline font-semibold">sign in</Link> to place an order.
                  </div>
                )}

                <button
                  onClick={handleSubmit}
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-neon text-white font-semibold hover:bg-neon-light transition-all"
                >
                  <CreditCard size={18} />
                  {currentUser ? `Pay $${currentTier?.price || 0}` : 'Sign In to Order'}
                </button>

                <p className={`text-center text-xs mt-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                  Secure payment simulation. No real charges will be made.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
