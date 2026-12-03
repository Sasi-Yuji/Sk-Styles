import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { VaultMembershipCard } from '@/components/ui/vault-membership-card';
import { 
  Lock, 
  Mail, 
  User, 
  Send, 
  RotateCcw, 
  CheckCircle, 
  ArrowLeft, 
  ArrowRight,
  Eye, 
  EyeOff,
  Sparkles,
  Award,
  ShieldCheck,
  LogOut,
  Package
} from 'lucide-react';

export default function LoginPage() {
  const { user, login, logout, orders, setActiveTab, showToast } = useCart();
  const [activeMode, setActiveMode] = useState('login'); // 'login' | 'signup' | 'contact'
  
  // Login / Signup State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Contact Form State
  const [contactData, setContactData] = useState({
    fullName: '',
    contactEmail: '',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Forgot Password modal
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  // Interactive hero preview colorway matching Home Hero
  const [heroVariantIndex, setHeroVariantIndex] = useState(0);
  const heroVariants = [
    {
      name: 'Onyx',
      label: 'Onyx Black',
      src: '/onyx.png',
      swatch: '#1c1917',
      tint: 'rgba(120, 113, 108, 0.16)',
      pairImage: '/hod.png',
      pairLabel: 'Urban Motion Hoodie'
    },
    {
      name: 'Cobalt',
      label: 'Electric Cobalt',
      src: '/cobalt.webp',
      swatch: '#2563eb',
      tint: 'rgba(37, 99, 235, 0.14)',
      pairImage: '/shir.png',
      pairLabel: 'Organic Oxford Shirt'
    },
    {
      name: 'Cloud',
      label: 'Cloud White',
      src: '/cloud.webp',
      swatch: '#d6d3d1',
      tint: 'rgba(217, 119, 6, 0.14)',
      pairImage: '/jack.png',
      pairLabel: 'Heavy Denim Jacket'
    }
  ];
  const activeHero = heroVariants[heroVariantIndex];

  // Email format regex matching original validation
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();

    if (activeMode === 'signup' && !name.trim()) {
      setErrorMessage('Please enter your full name');
      return;
    }

    if (!cleanEmail) {
      setErrorMessage('Enter an email');
      return;
    }

    if (!emailRegex.test(cleanEmail)) {
      setErrorMessage('Invalid Email Address');
      return;
    }

    if (!password) {
      setErrorMessage('Please enter your password');
      return;
    }

    setErrorMessage('');
    login(cleanEmail);
    setActiveTab('home');
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactData.fullName || !contactData.contactEmail || !contactData.message) {
      showToast('Please fill out all contact fields.', 'warning');
      return;
    }
    setContactSubmitted(true);
    showToast('Your message has been sent to SK STYLES support!', 'success');
  };

  const handleContactReset = () => {
    setContactData({ fullName: '', contactEmail: '', message: '' });
    setContactSubmitted(false);
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail || !emailRegex.test(forgotEmail)) {
      showToast('Please provide a valid email address.', 'warning');
      return;
    }
    showToast(`Password reset link sent to ${forgotEmail}!`, 'success');
    setShowForgotModal(false);
    setForgotEmail('');
  };

  return (
    <div className="w-full min-h-[calc(100vh-70px)] bg-gradient-to-b from-stone-100 via-stone-50 to-white relative overflow-hidden flex flex-col">
      {/* Full-Viewport Split Editorial Layout (Zero Dead Space) */}
      <div className="flex-1 w-full grid grid-cols-1 lg:grid-cols-12">

        {/* Left Full-Height Home Hero Studio Showcase */}
        <section className="order-2 lg:order-1 lg:col-span-7 relative flex flex-col justify-between p-6 sm:p-10 xl:px-14 xl:py-10 bg-gradient-to-b from-stone-100 via-stone-50 to-white border-t lg:border-t-0 lg:border-r border-stone-200/80 overflow-hidden">
          {/* Dynamic Colorway Tint Wash matching SneakerProductHero */}
          <div
            className="absolute inset-0 pointer-events-none transition-all duration-700"
            style={{
              background: `radial-gradient(62% 58% at 52% 48%, ${activeHero.tint}, transparent 72%)`
            }}
          />

          {/* Top Announcement Bar matching Home Hero */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider bg-stone-900 text-white shadow-sm">
                <Sparkles size={12} className="text-amber-400" />
                <span>COLLECTION 2026 • VIP CLIENT PORTAL</span>
              </span>
              <span className="text-xs text-stone-500 font-medium hidden sm:inline">
                Streetwear &amp; Engineered Footwear
              </span>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('collections')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-stone-300 text-stone-700 hover:border-stone-900 transition-all shadow-sm"
            >
              <span>Explore Lookbook</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {/* Center Product Stage (Mirroring Home Hero) */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-8 lg:py-4 min-h-[260px]">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[4.5rem] sm:text-[6.5rem] xl:text-[8.5rem] font-black tracking-tighter uppercase text-stone-900/[0.045] select-none pointer-events-none leading-none"
            >
              {activeHero.name}
            </span>

            <div className="relative flex flex-col xl:flex-row items-center justify-center w-full max-w-lg gap-3 xl:gap-0">
              {/* Paired Apparel Thumbnail Card */}
              <div className="hidden sm:flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-white/90 backdrop-blur-md border border-stone-200/90 shadow-md xl:absolute xl:left-0 xl:bottom-2 z-20 order-2 xl:order-1">
                <img
                  src={activeHero.pairImage}
                  alt={activeHero.pairLabel}
                  className="w-11 h-11 rounded-xl object-contain bg-stone-50 p-1 border border-stone-200"
                />
                <div className="text-left pr-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 block">
                    Paired Look
                  </span>
                  <span className="text-xs font-bold text-stone-900 whitespace-nowrap">
                    {activeHero.pairLabel}
                  </span>
                </div>
              </div>

              {/* Floating Hero Sneaker */}
              <img
                key={activeHero.src}
                src={activeHero.src}
                alt={`Kestrel Vapor Pace 3 in ${activeHero.label}`}
                className="w-60 sm:w-72 xl:w-[23rem] h-auto object-contain drop-shadow-[0_24px_26px_rgba(15,23,42,0.18)] -rotate-6 transition-all duration-500 hover:rotate-0 hover:scale-[1.03] order-1 xl:order-2"
              />
            </div>

            <div className="w-56 sm:w-72 h-4 rounded-full bg-stone-900/10 blur-md mt-2" />

            {/* Interactive Colorway Swatches */}
            <div className="mt-5 flex items-center gap-3 px-4 py-2 rounded-full bg-white/85 backdrop-blur-md border border-stone-200/90 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                {activeHero.label}
              </span>
              <div className="h-3.5 w-px bg-stone-200" />
              <div className="flex items-center gap-2">
                {heroVariants.map((variant, idx) => (
                  <button
                    key={variant.name}
                    type="button"
                    onClick={() => setHeroVariantIndex(idx)}
                    aria-label={`Preview ${variant.label}`}
                    title={variant.label}
                    className={`w-5 h-5 rounded-full border transition-all ${
                      heroVariantIndex === idx
                        ? 'scale-110 ring-2 ring-stone-900 ring-offset-2 border-stone-400'
                        : 'border-stone-300 opacity-75 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: variant.swatch }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Editorial Headline & 3-Column VIP Benefits */}
          <div className="relative z-10 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black leading-tight tracking-tight text-stone-900">
                  Curated Streetwear &amp; Kestrel Footwear.
                </h2>
                <p className="text-xs sm:text-sm text-stone-500 mt-1.5 max-w-xl">
                  Sign in to manage orders, unlock early-access vault drops, and sync your wardrobe across devices.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-stone-200/80">
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/85 border border-stone-200/80 shadow-sm">
                <ShieldCheck size={18} className="text-amber-500 shrink-0" />
                <div>
                  <span className="text-xs font-extrabold text-stone-900 block">48h Early Drops</span>
                  <span className="text-[11px] text-stone-500">Priority capsule access</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/85 border border-stone-200/80 shadow-sm">
                <Award size={18} className="text-rose-500 shrink-0" />
                <div>
                  <span className="text-xs font-extrabold text-stone-900 block">₹500 Referral Bonus</span>
                  <span className="text-[11px] text-stone-500">Instant member credit</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/85 border border-stone-200/80 shadow-sm">
                <Sparkles size={18} className="text-stone-800 shrink-0" />
                <div>
                  <span className="text-xs font-extrabold text-stone-900 block">15% Outfit Combos</span>
                  <span className="text-[11px] text-stone-500">Dress &amp; shoe pairings</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Full-Height Auth / Account Panel */}
        <section className="order-1 lg:order-2 lg:col-span-5 bg-white flex flex-col justify-center px-6 py-10 sm:px-12 xl:px-14">
          <div className="w-full max-w-md mx-auto">
            {user ? (
              /* =====================================================================
                 LOGGED IN VIP MEMBER DASHBOARD WITH 3D VAULT CARD
                 ===================================================================== */
              <div className="text-center space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-widest uppercase bg-stone-900 text-white mb-2 shadow-sm">
                    <Sparkles size={12} className="text-amber-400" />
                    <span>SK STYLES VIP MEMBER</span>
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
                    Welcome back, {user.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-500 mt-1">
                    Move cursor to tilt or click card to flip for your vault code.
                  </p>
                </div>

                <VaultMembershipCard
                  variant="titanium"
                  memberName={user.name}
                  memberEmail={user.email}
                  onCopyCode={(code) =>
                    showToast(`Promo code ${code} copied for extra 15% off!`, 'success')
                  }
                />

                {/* Recent Orders History */}
                <div className="text-left rounded-2xl bg-stone-50 border border-stone-200/90 p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-600 inline-flex items-center gap-1.5">
                      <Package size={13} className="text-rose-600" />
                      <span>Recent Orders ({orders.length})</span>
                    </span>
                    {orders.length > 0 && (
                      <span className="text-[10px] font-bold text-emerald-600">Express Queue</span>
                    )}
                  </div>

                  {orders.length === 0 ? (
                    <p className="text-xs text-stone-500 m-0">
                      No orders placed yet. Your completed checkouts will appear here.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                      {orders.slice(0, 4).map((ord) => (
                        <div
                          key={ord.id}
                          className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-stone-200/80 text-xs"
                        >
                          <div className="min-w-0">
                            <strong className="font-extrabold text-stone-900 block">
                              {ord.id} · {ord.items?.length || 1} {ord.items?.length === 1 ? 'item' : 'items'}
                            </strong>
                            <span className="text-[10px] text-stone-500 block truncate">
                              {ord.date} · {ord.paymentMethod?.toUpperCase()} {ord.city ? `· ${ord.city}` : ''}
                            </span>
                          </div>
                          <strong className="font-black text-stone-900 shrink-0">
                            ₹{Number(ord.total || 0).toLocaleString('en-IN')}
                          </strong>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('home')}
                    className="flex-1 py-3.5 px-5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Continue Shopping</span>
                    <ArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={logout}
                    className="py-3.5 px-5 rounded-full bg-white hover:bg-rose-50 text-stone-700 hover:text-rose-600 border border-stone-300 text-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            ) : (
              /* =====================================================================
                 LOGIN / SIGN UP / CONTACT FORM PANEL
                 ===================================================================== */
              <div>
                {/* Mode Switcher */}
                <div className="flex p-1 rounded-full bg-stone-100 border border-stone-200 mb-7">
                  {[
                    { id: 'login', label: 'Login' },
                    { id: 'signup', label: 'Sign Up' },
                    { id: 'contact', label: 'Contact Us' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveMode(tab.id);
                        setErrorMessage('');
                      }}
                      className={`flex-1 py-2.5 px-3 rounded-full text-xs sm:text-sm font-bold transition-all ${
                        activeMode === tab.id
                          ? 'bg-stone-900 text-white shadow-sm'
                          : 'text-stone-500 hover:text-stone-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {activeMode !== 'contact' ? (
                  <div>
                    <div className="mb-6">
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-600">
                        {activeMode === 'login' ? 'MEMBER SIGN IN' : 'NEW ACCOUNT'}
                      </span>
                      <h1 className="text-2xl sm:text-3xl font-black text-stone-900 mt-1 tracking-tight">
                        {activeMode === 'login' ? 'Welcome back' : 'Create your account'}
                      </h1>
                      <p className="text-xs sm:text-sm text-stone-500 mt-1">
                        {activeMode === 'login'
                          ? 'Enter your credentials to access your SK STYLES profile.'
                          : 'Join the club for priority drops and ₹500 referral rewards.'}
                      </p>
                    </div>

                    <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
                      {activeMode === 'signup' && (
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                            Full Name
                          </label>
                          <div className="relative flex items-center">
                            <User size={16} className="absolute left-3.5 text-stone-400 pointer-events-none" />
                            <input
                              type="text"
                              placeholder="Johnathan Mercer"
                              value={name}
                              onChange={(e) => {
                                setName(e.target.value);
                                if (errorMessage) setErrorMessage('');
                              }}
                              className="w-full pl-10 pr-4 py-3 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 focus:ring-2 focus:ring-stone-900/10 transition-all"
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                          Email Address
                        </label>
                        <div className="relative flex items-center">
                          <Mail size={16} className="absolute left-3.5 text-stone-400 pointer-events-none" />
                          <input
                            type="email"
                            id="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errorMessage) setErrorMessage('');
                            }}
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 focus:ring-2 focus:ring-stone-900/10 transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500">
                            Password
                          </label>
                          <button
                            type="button"
                            onClick={() => setShowForgotModal(true)}
                            className="text-xs font-bold text-rose-600 hover:text-rose-500 transition-colors"
                          >
                            Forgot Password?
                          </button>
                        </div>
                        <div className="relative flex items-center">
                          <Lock size={16} className="absolute left-3.5 text-stone-400 pointer-events-none" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => {
                              setPassword(e.target.value);
                              if (errorMessage) setErrorMessage('');
                            }}
                            className="w-full pl-10 pr-11 py-3 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 focus:ring-2 focus:ring-stone-900/10 transition-all"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-3.5 text-stone-400 hover:text-stone-900 transition-colors"
                          >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>

                      {errorMessage && (
                        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-600">
                          {errorMessage}
                        </div>
                      )}

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-extrabold text-sm shadow-lg shadow-stone-900/15 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 mt-2"
                      >
                        <span>{activeMode === 'login' ? 'Sign In to SK STYLES' : 'Create Account'}</span>
                        <ArrowRight size={16} />
                      </button>
                    </form>
                  </div>
                ) : (
                  /* Contact Support View */
                  <div>
                    <div className="mb-6">
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-600">
                        CONCIERGE DESK
                      </span>
                      <h1 className="text-2xl sm:text-3xl font-black text-stone-900 mt-1 tracking-tight">
                        Contact Support
                      </h1>
                      <p className="text-xs sm:text-sm text-stone-500 mt-1">
                        Questions about sizing, orders, or custom styling? Reach our team directly.
                      </p>
                    </div>

                    {!contactSubmitted ? (
                      <form onSubmit={handleContactSubmit} className="space-y-4">
                        <div className="relative flex items-center">
                          <User size={16} className="absolute left-3.5 text-stone-400 pointer-events-none" />
                          <input
                            type="text"
                            placeholder="Full Name"
                            value={contactData.fullName}
                            onChange={(e) => setContactData({ ...contactData, fullName: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 transition-all"
                          />
                        </div>

                        <div className="relative flex items-center">
                          <Mail size={16} className="absolute left-3.5 text-stone-400 pointer-events-none" />
                          <input
                            type="email"
                            placeholder="Email Address"
                            value={contactData.contactEmail}
                            onChange={(e) => setContactData({ ...contactData, contactEmail: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 transition-all"
                          />
                        </div>

                        <textarea
                          placeholder="How can we help you?"
                          rows={4}
                          value={contactData.message}
                          onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                          className="w-full p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 transition-all resize-y"
                        />

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={handleContactReset}
                            className="py-3 px-4 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                          >
                            <RotateCcw size={14} /> Reset
                          </button>
                          <button
                            type="submit"
                            className="flex-1 py-3 px-5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 shadow-md"
                          >
                            <Send size={15} /> Send Message
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                        <CheckCircle size={40} className="text-emerald-600 mx-auto" />
                        <h3 className="text-lg font-extrabold text-stone-900">Message Received!</h3>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          Thanks, <strong>{contactData.fullName}</strong>. Our support team will reply to{' '}
                          <strong>{contactData.contactEmail}</strong> within 24 hours.
                        </p>
                        <button
                          type="button"
                          onClick={handleContactReset}
                          className="px-4 py-2 rounded-full bg-white border border-stone-200 text-xs font-bold text-stone-800 hover:bg-stone-50"
                        >
                          Send Another Message
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-7 pt-5 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400">
                  <button
                    type="button"
                    onClick={() => setActiveTab('home')}
                    className="font-bold text-stone-600 hover:text-stone-900 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <ArrowLeft size={14} />
                    <span>Back to Store</span>
                  </button>
                  <span>Protected by 256-bit SSL</span>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div
          className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowForgotModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-stone-200 p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-black text-stone-900">Reset Password</h3>
            <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
              Enter the email address associated with your SK STYLES account and we will send you a recovery link.
            </p>
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              <div className="relative flex items-center">
                <Mail size={16} className="absolute left-3.5 text-stone-400 pointer-events-none" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>
              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="px-4 py-2.5 rounded-full bg-stone-100 text-stone-700 text-xs font-bold hover:bg-stone-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-colors"
                >
                  Send Recovery Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
