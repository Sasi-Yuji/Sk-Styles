import React, { useEffect, useRef, useState } from 'react';
import { useCart } from '../context/CartContext';
import { LiquidCheckout } from '@/components/ui/liquid-glass-checkout';
import DepotOrderButton from '@/components/ui/depot-order-button';
import {
  X,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  DollarSign,
  Smartphone,
  Package,
  ShieldCheck,
  Lock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Truck,
} from 'lucide-react';

export default function CheckoutModal({ onClose }) {
  const {
    storeSettings,
    cart,
    grandTotal,
    subtotal,
    shipping,
    discountAmount,
    appliedPromo,
    promoRule,
    applyPromoCode,
    removePromoCode,
    clearCart,
    addOrder,
    showToast,
    user,
    setIsCartOpen,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');

  const [formData, setFormData] = useState({
    name: user ? user.name : '',
    email: user ? user.email : '',
    address: '',
    city: '',
    zip: '',
    phone: '',
    paymentMethod: 'card',
    upiId: '',
  });

  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [paidSummary, setPaidSummary] = useState({ total: grandTotal, count: cart.length });
  const [formError, setFormError] = useState('');
  const [showMissingFields, setShowMissingFields] = useState(false);
  const orderTimerRef = useRef(null);
  const shippingRef = useRef(null);

  useEffect(() => {
    return () => {
      if (orderTimerRef.current) window.clearTimeout(orderTimerRef.current);
    };
  }, []);

  const handleChange = (e) => {
    if (formError) setFormError('');
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateShipping = () => {
    const missing = [];
    if (!formData.name.trim()) missing.push('Full Name');
    if (!formData.email.trim()) missing.push('Email');
    if (!formData.address.trim()) missing.push('Street Address');
    if (!formData.city.trim()) missing.push('City');
    if (!formData.zip.trim()) missing.push('Postal Code');
    if (!formData.phone.trim()) missing.push('Phone Number');
    if (missing.length > 0) {
      setShowMissingFields(true);
      const msg = `Please enter ${missing.join(', ')} in Shipping Address on the left.`;
      setFormError(msg);
      showToast(msg, 'warning');
      shippingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return false;
    }
    setShowMissingFields(false);
    setFormError('');
    return true;
  };

  const completeOrder = () => {
    const generatedId = 'SK-' + Math.floor(100000 + Math.random() * 900000);
    setPaidSummary({ total: grandTotal, count: cart.length });
    addOrder({
      id: generatedId,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      items: cart,
      total: grandTotal,
      discount: discountAmount,
      shipping,
      paymentMethod: formData.paymentMethod,
      city: formData.city,
    });
    setOrderId(generatedId);
    setIsSuccess(true);
    clearCart();
    showToast('Order placed successfully! 🎉', 'success');
  };

  const handleLiquidPay = async () => {
    if (!validateShipping()) {
      throw new Error('Please fill in your shipping address first.');
    }
    await new Promise((resolve) => setTimeout(resolve, 600));
    orderTimerRef.current = window.setTimeout(() => {
      completeOrder();
    }, 1150);
  };

  const scheduleCompleteOrder = () => {
    if (orderTimerRef.current) window.clearTimeout(orderTimerRef.current);
    orderTimerRef.current = window.setTimeout(() => {
      completeOrder();
    }, 900);
  };

  const handleBackToBag = () => {
    onClose();
    setIsCartOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-gradient-to-b from-stone-100 via-stone-50 to-white flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout and Payment"
    >
      {/* Compact Edge-to-Edge Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-stone-200/90 shrink-0">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={storeSettings.logo || '/sk style.png'}
              alt={storeSettings.storeName}
              className="w-9 h-9 rounded-xl bg-white p-1 border border-stone-200 object-contain shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-stone-900 tracking-tight m-0">
                  Checkout &amp; Payment
                </h2>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <Lock size={10} />
                  <span>256-Bit SSL</span>
                </span>
              </div>
              <p className="text-[11px] text-stone-500 m-0">
                Complete your order with {storeSettings.storeName} for express dispatch
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isSuccess && (
              <button
                type="button"
                onClick={handleBackToBag}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-stone-700 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Back to Bag</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Checkout"
              className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-900 text-stone-600 hover:text-white flex items-center justify-center transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Edge-to-Edge Body (Fits All 3 Sections in One View on Desktop) */}
      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col justify-center">
        {!isSuccess ? (
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Column (5 cols): Shipping Address + Bag Items Summary Together */}
            <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
              {/* 1. Compact Shipping Address */}
              <section
                ref={shippingRef}
                className={`rounded-2xl sm:rounded-3xl bg-white border p-4 sm:p-5 shadow-sm transition-colors ${
                  showMissingFields ? 'border-rose-400 ring-2 ring-rose-500/15' : 'border-stone-200/90'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-[11px] font-black flex items-center justify-center">
                      1
                    </span>
                    <h3 className="text-sm sm:text-base font-black text-stone-900 tracking-tight m-0">
                      Shipping Address
                    </h3>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    Required *
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Saran Kumar"
                      className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. saran@example.com"
                      className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 transition-all"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House / Flat number, Street, Area"
                      className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                      City / District *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Chennai, Mumbai"
                      className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                      Postal Code / PIN *
                    </label>
                    <input
                      type="text"
                      name="zip"
                      required
                      value={formData.zip}
                      onChange={handleChange}
                      placeholder="e.g. 600001"
                      className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 transition-all"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 95667 26011"
                      className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 transition-all"
                    />
                  </div>
                </div>
              </section>

              {/* 2. Bag Items & Total Summary Card */}
              <section className="flex-1 rounded-2xl sm:rounded-3xl bg-white border border-stone-200/90 p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-[11px] font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm sm:text-base font-black text-stone-900 tracking-tight m-0">
                      Bag Items ({cart.length})
                    </h3>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-600 inline-flex items-center gap-1">
                    <Truck size={13} /> Express Dispatch
                  </span>
                </div>

                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div
                      key={`${item.id}-${item.size}`}
                      className="flex items-center justify-between gap-3 p-2 rounded-xl bg-stone-50 border border-stone-200/70"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 rounded-lg bg-white p-1 border border-stone-200 object-contain shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-stone-900 truncate m-0">
                            {item.name}
                          </p>
                          <span className="text-[11px] text-stone-500">
                            Qty {item.qty} · Size {item.size}
                          </span>
                        </div>
                      </div>
                      <strong className="text-xs font-black text-stone-900 shrink-0">
                        ₹{(item.qty * item.price).toLocaleString('en-IN')}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="border-t border-stone-200 pt-2.5 space-y-2 text-xs sm:text-sm">
                  {appliedPromo ? (
                    <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                      <span className="font-bold text-emerald-700">
                        Code <span className="font-mono">{appliedPromo}</span> ({promoRule?.value}% off): -₹
                        {discountAmount.toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        className="font-bold text-rose-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            if (applyPromoCode(promoInput)) setPromoInput('');
                          }
                        }}
                        placeholder="Promo code (SKVAULT15)"
                        className="flex-1 min-w-0 px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-900 uppercase outline-none focus:bg-white focus:border-stone-900"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (applyPromoCode(promoInput)) setPromoInput('');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-rose-600 text-white text-xs font-bold transition-colors shrink-0"
                      >
                        Apply
                      </button>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3 text-stone-600 text-xs">
                      <span>
                        Subtotal:{' '}
                        <strong className="text-stone-900">
                          ₹{subtotal.toLocaleString('en-IN')}
                        </strong>
                      </span>
                      <span>
                        Shipping:{' '}
                        <strong className="text-emerald-600">
                          {shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString('en-IN')}`}
                        </strong>
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xs font-bold text-stone-500">Total:</span>
                      <strong className="text-lg font-black text-rose-600">
                        ₹{grandTotal.toLocaleString('en-IN')}
                      </strong>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column (7 cols): Horizontal Payment Method Selector + Liquid Checkout */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {/* 3. Payment Method Horizontal Switcher */}
              <section className="rounded-2xl sm:rounded-3xl bg-white border border-stone-200/90 p-3.5 sm:p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-[11px] font-black flex items-center justify-center">
                    3
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-stone-900 tracking-tight m-0">
                    Payment Method
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    {
                      id: 'card',
                      title: 'Card (Liquid Glass)',
                      desc: 'Visa, Mastercard, Amex',
                      icon: <CreditCard size={16} />,
                    },
                    {
                      id: 'upi',
                      title: 'Instant UPI / QR',
                      desc: 'GPay, PhonePe, Paytm',
                      icon: <Smartphone size={16} />,
                    },
                    {
                      id: 'cod',
                      title: 'Cash on Delivery',
                      desc: 'Pay at your doorstep',
                      icon: <DollarSign size={16} />,
                    },
                  ].map((opt) => {
                    const active = formData.paymentMethod === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-center gap-2.5 p-2.5 sm:p-3 rounded-2xl border cursor-pointer transition-all ${
                          active
                            ? 'bg-rose-50/80 border-rose-500 shadow-sm'
                            : 'bg-stone-50/80 border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={opt.id}
                          checked={active}
                          onChange={handleChange}
                          className="accent-rose-600 shrink-0"
                        />
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            active
                              ? 'bg-rose-600 text-white'
                              : 'bg-white border border-stone-200 text-stone-700'
                          }`}
                        >
                          {opt.icon}
                        </div>
                        <div className="min-w-0">
                          <strong className="block text-xs font-extrabold text-stone-900 truncate">
                            {opt.title}
                          </strong>
                          <span className="block text-[10px] text-stone-500 truncate">
                            {opt.desc}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </section>

              {/* Active Payment Stage */}
              {formData.paymentMethod === 'card' ? (
                <div className="flex-1 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-stone-200/75 via-stone-100 to-rose-50/40 border border-stone-200/90 p-4 sm:p-6 xl:p-8 shadow-inner flex flex-col justify-between gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-stone-900 text-white shadow-sm">
                      <Sparkles size={11} className="text-amber-400" />
                      <span>{storeSettings.storeName} LIQUID CHECKOUT</span>
                    </span>
                    <span className="text-xs text-stone-600 font-medium">
                      Tilt card with cursor · Flips automatically on CVC
                    </span>
                  </div>

                  <div className="my-auto py-1">
                    <LiquidCheckout
                      amount={grandTotal}
                      currency="INR"
                      locale="en-IN"
                      merchant={storeSettings.storeName}
                      tone="light"
                      resetAfter={0}
                      cards={[
                        {
                          id: 'sky',
                          label: 'SK Crimson',
                          theme: 'sky',
                          brand: 'VISA',
                          last4: '4242',
                          holder: formData.name || 'SK Member',
                          expiry: '09/29',
                        },
                        {
                          id: 'glass',
                          label: 'SK Atelier Stone',
                          theme: 'glass',
                          brand: 'Mastercard',
                          last4: '4444',
                          holder: formData.name || 'SK Member',
                          expiry: '12/28',
                        },
                        {
                          id: 'deep',
                          label: 'SK Midnight Navy',
                          theme: 'deep',
                          brand: 'AMEX',
                          last4: '0005',
                          holder: formData.name || 'SK Member',
                          expiry: '01/30',
                        },
                      ]}
                      note="256-bit SSL encrypted • Fill shipping address on the left before paying"
                      onPay={handleLiquidPay}
                    />
                  </div>

                  <div className="flex items-center justify-center gap-2 text-xs text-stone-500 font-medium">
                    <ShieldCheck size={14} className="text-emerald-600" />
                    <span>30-Day Money-Back Guarantee &amp; Instant Order Confirmation</span>
                  </div>
                </div>
              ) : formData.paymentMethod === 'upi' ? (
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="flex-1 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-stone-200/75 via-stone-100 to-rose-50/40 border border-stone-200/90 p-5 sm:p-7 shadow-inner grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                >
                  {/* Left Visual UPI QR & Apps Card */}
                  <div className="md:col-span-5 flex flex-col items-center justify-center">
                    <div className="w-full max-w-[260px] rounded-2xl bg-white border border-stone-200/90 p-4 shadow-md text-center space-y-3">
                      <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
                        <span>SK STYLES UPI</span>
                        <span className="text-emerald-600">Instant</span>
                      </div>

                      {/* Stylized QR Matrix */}
                      <div className="w-32 h-32 mx-auto rounded-xl bg-stone-50 border border-stone-200 p-2.5 grid grid-cols-5 gap-1">
                        {[
                          1, 1, 1, 0, 1,
                          1, 0, 1, 1, 0,
                          1, 1, 0, 1, 1,
                          0, 1, 1, 0, 1,
                          1, 0, 1, 1, 1,
                        ].map((cell, idx) => (
                          <span
                            key={idx}
                            className={`rounded-[2px] ${cell ? 'bg-stone-900' : 'bg-stone-200/70'}`}
                          />
                        ))}
                      </div>

                      <div>
                        <strong className="text-sm font-black text-stone-900 block">
                          ₹{grandTotal.toLocaleString('en-IN')}
                        </strong>
                        <span className="text-[11px] text-stone-500 font-mono">
                          skstyles@okicici
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                        {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                          <button
                            key={app}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                upiId:
                                  prev.upiId ||
                                  `${(prev.name || 'member').toLowerCase().replace(/\s+/g, '')}@${app.toLowerCase()}`,
                              }))
                            }
                            className="px-2.5 py-1 rounded-full bg-stone-100 hover:bg-stone-900 text-stone-700 hover:text-white text-[10px] font-bold transition-colors"
                          >
                            {app}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Compact UPI Form */}
                  <div className="md:col-span-7 w-full max-w-sm mx-auto rounded-2xl bg-white border border-stone-200/90 p-5 sm:p-6 shadow-sm space-y-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-stone-900 text-white mb-2">
                        <Sparkles size={10} className="text-amber-400" />
                        <span>INSTANT UPI PAYMENT</span>
                      </span>
                      <h3 className="text-lg font-black text-stone-900 tracking-tight m-0">
                        Pay Directly via UPI
                      </h3>
                      <p className="text-xs text-stone-500 mt-1 mb-0">
                        Enter your UPI ID or tap an app badge to auto-fill and receive a collect request.
                      </p>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                        Your UPI ID *
                      </label>
                      <input
                        type="text"
                        name="upiId"
                        value={formData.upiId}
                        onChange={handleChange}
                        placeholder="e.g. username@okaxis"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 transition-all"
                      />
                    </div>

                    <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-600">Amount Payable</span>
                      <strong className="text-lg font-black text-stone-900">
                        ₹{grandTotal.toLocaleString('en-IN')}
                      </strong>
                    </div>

                    {formError && (
                      <div className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700">
                        <AlertCircle size={14} className="shrink-0 mt-0.5 text-rose-600" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <DepotOrderButton
                      key="depot-upi"
                      className="!max-w-full"
                      brandMark="SK HUB"
                      label={`Confirm & Pay ₹${grandTotal.toLocaleString('en-IN')}`}
                      doneLabel="Order Placed"
                      doneMessage={`Order placed via UPI for ₹${grandTotal.toLocaleString('en-IN')}.`}
                      onOrder={() => {
                        if (!validateShipping()) return false;
                        if (!formData.upiId.trim()) {
                          const msg = 'Please enter your UPI ID (e.g. name@okaxis) or tap an app above.';
                          setFormError(msg);
                          showToast(msg, 'warning');
                          return false;
                        }
                        return true;
                      }}
                      onComplete={scheduleCompleteOrder}
                    />

                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500 font-medium">
                      <ShieldCheck size={13} className="text-emerald-600" />
                      <span>Instant UPI verification &amp; 30-day returns</span>
                    </div>
                  </div>
                </form>
              ) : (
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="flex-1 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-stone-200/75 via-stone-100 to-rose-50/40 border border-stone-200/90 p-5 sm:p-7 shadow-inner grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                >
                  {/* Left COD Doorstep Assurance Card */}
                  <div className="md:col-span-5 flex flex-col items-center justify-center">
                    <div className="w-full max-w-[260px] rounded-2xl bg-stone-900 text-white p-5 shadow-lg space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                          DOORSTEP PAY
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                          ₹0 Extra Fee
                        </span>
                      </div>

                      <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                        <Package size={22} className="text-amber-400" />
                      </div>

                      <div className="space-y-2 text-xs text-slate-300">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                          <span>Inspect parcel before paying</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                          <span>Pay via Cash or Doorstep QR</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                          <span>Express 3–5 day dispatch</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Compact COD Confirmation Panel */}
                  <div className="md:col-span-7 w-full max-w-sm mx-auto rounded-2xl bg-white border border-stone-200/90 p-5 sm:p-6 shadow-sm space-y-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-stone-900 text-white mb-2">
                        <Sparkles size={10} className="text-amber-400" />
                        <span>CASH ON DELIVERY</span>
                      </span>
                      <h3 className="text-lg font-black text-stone-900 tracking-tight m-0">
                        Pay at Your Doorstep
                      </h3>
                      <p className="text-xs text-stone-500 mt-1 mb-0">
                        Confirm your shipping details on the left and pay safely when your parcel arrives.
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between text-stone-600">
                        <span>Delivery to</span>
                        <strong className="text-stone-900 truncate max-w-[160px]">
                          {formData.city || 'Enter city on left'}
                        </strong>
                      </div>
                      <div className="flex items-center justify-between pt-1.5 border-t border-stone-200/80">
                        <span className="font-bold text-stone-700">Payable on Delivery</span>
                        <strong className="text-lg font-black text-stone-900">
                          ₹{grandTotal.toLocaleString('en-IN')}
                        </strong>
                      </div>
                    </div>

                    {formError && (
                      <div className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700">
                        <AlertCircle size={14} className="shrink-0 mt-0.5 text-rose-600" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <DepotOrderButton
                      key="depot-cod"
                      className="!max-w-full"
                      brandMark="SK HUB"
                      label={`Order Now · ₹${grandTotal.toLocaleString('en-IN')}`}
                      doneLabel="Order Placed"
                      doneMessage={`Order placed via Cash on Delivery for ₹${grandTotal.toLocaleString('en-IN')}.`}
                      onOrder={() => validateShipping()}
                      onComplete={scheduleCompleteOrder}
                    />

                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500 font-medium">
                      <ShieldCheck size={13} className="text-emerald-600" />
                      <span>30-Day Money-Back Guarantee &amp; Free Returns</span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        ) : (
          /* Full-Width Order Confirmation Screen */
          <div className="max-w-2xl mx-auto my-auto rounded-3xl bg-white border border-stone-200 shadow-xl p-8 sm:p-12 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 size={46} />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
                Order Placed Successfully!
              </h2>
              <div className="inline-block mt-3 px-4 py-1.5 rounded-full bg-stone-100 border border-stone-200 text-xs font-bold text-stone-700">
                Order Reference: <strong className="text-stone-900">{orderId}</strong>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed max-w-lg mx-auto">
              Thank you, <strong>{formData.name}</strong>! Your order of{' '}
              <strong>₹{paidSummary.total.toLocaleString('en-IN')}</strong> has been placed into our atelier queue. A confirmation receipt has been sent to{' '}
              <strong>{formData.email}</strong>.
            </p>

            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-center gap-4 text-left max-w-md mx-auto">
              <div className="w-11 h-11 rounded-xl bg-stone-900 text-white flex items-center justify-center shrink-0">
                <Package size={20} />
              </div>
              <div>
                <strong className="text-sm font-extrabold text-stone-900 block">
                  Estimated Express Delivery
                </strong>
                <p className="text-xs text-stone-500 m-0">
                  3 to 5 business days to {formData.city || 'your address'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-stone-900 hover:bg-rose-600 text-white text-sm font-extrabold transition-colors shadow-md"
            >
              <span>Continue Shopping</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
