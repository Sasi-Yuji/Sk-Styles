import React, { useState } from 'react';
import { useCart, FREE_SHIPPING_THRESHOLD } from '../context/CartContext';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Truck,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';

export default function CartWidget() {
  const {
    storeSettings,
    cart,
    updateQty,
    removeFromCart,
    clearCart,
    subtotal,
    shipping,
    grandTotal,
    totalCount,
    appliedPromo,
    promoRule,
    discountAmount,
    applyPromoCode,
    removePromoCode,
    setIsCartOpen,
    setIsCheckoutOpen,
    setActiveTab,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleContinueShopping = () => {
    setIsCartOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-[90] overflow-y-auto bg-gradient-to-b from-stone-100 via-stone-50 to-white"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      {/* Sticky Full-Width Top Header */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-stone-200/90">
        <div className="w-full px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-stone-900 text-white flex items-center justify-center shadow-sm">
              <ShoppingBag size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-stone-900 tracking-tight m-0">
                  Shopping Bag
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-stone-900 text-white">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'}
                </span>
              </div>
              <p className="text-xs text-stone-500 m-0">
                {storeSettings.storeName} • Complimentary express shipping on orders over ₹
                {Number(storeSettings.freeShippingThreshold || 999).toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {cart.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="px-3.5 py-2 rounded-full text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              onClick={handleContinueShopping}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-stone-800 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors"
            >
              <ArrowLeft size={15} />
              <span className="hidden sm:inline">Continue Shopping</span>
              <X size={15} className="sm:hidden" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Full-Width Content */}
      <main className="w-full px-4 sm:px-6 lg:px-10 py-8">
        {cart.length === 0 ? (
          <div className="max-w-xl mx-auto my-12 rounded-3xl bg-white border border-stone-200 shadow-sm p-10 sm:p-14 text-center space-y-5">
            <div className="w-20 h-20 rounded-full bg-stone-100 border border-stone-200 text-stone-400 flex items-center justify-center mx-auto">
              <ShoppingBag size={36} />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-stone-900 text-white mb-3">
                <Sparkles size={11} className="text-amber-400" />
                <span>{storeSettings.storeName} BAG</span>
              </span>
              <h3 className="text-2xl font-black text-stone-900 tracking-tight">
                Your Shopping Bag is Empty
              </h3>
              <p className="text-sm text-stone-500 mt-1.5">
                Explore Kestrel footwear, heavyweight hoodies, and denim jackets to build your outfit.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                setActiveTab('products');
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-stone-900 hover:bg-rose-600 text-white text-sm font-bold transition-colors shadow-md"
            >
              <span>Explore Store</span>
              <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Columns: Full-Width Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="rounded-2xl sm:rounded-3xl bg-white border border-stone-200/90 p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-stone-100 border border-stone-200/80 p-2 shrink-0 flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.target.src =
                          'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=150&q=80';
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.category && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-stone-100 text-stone-600 border border-stone-200">
                          {item.category}
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-stone-900 text-white">
                        Size: {item.size}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-stone-900 leading-snug">
                      {item.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-500 font-medium">
                      Unit price: ₹{item.price.toLocaleString('en-IN')}
                    </p>
                  </div>

                  {/* Stepper, Line Total & Remove */}
                  <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                    <div className="inline-flex items-center rounded-full bg-stone-100 border border-stone-200 p-1 gap-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.size, -1)}
                        title="Decrease quantity"
                        aria-label="Decrease quantity"
                        className="w-8 h-8 rounded-full bg-white hover:bg-stone-900 hover:text-white text-stone-800 flex items-center justify-center shadow-sm transition-colors"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="min-w-[28px] text-center text-sm font-black text-stone-900">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.size, 1)}
                        title="Increase quantity"
                        aria-label="Increase quantity"
                        className="w-8 h-8 rounded-full bg-white hover:bg-stone-900 hover:text-white text-stone-800 flex items-center justify-center shadow-sm transition-colors"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <div className="text-right min-w-[90px]">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                        Subtotal
                      </span>
                      <strong className="text-lg font-black text-stone-900">
                        ₹{(item.qty * item.price).toLocaleString('en-IN')}
                      </strong>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id, item.size)}
                      title="Remove item"
                      aria-label="Remove item"
                      className="w-9 h-9 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-500 hover:text-white flex items-center justify-center transition-colors shrink-0"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right 4 Columns: Sticky Order Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-3xl bg-white border border-stone-200 shadow-lg p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                  <h3 className="text-lg font-black text-stone-900 tracking-tight m-0">
                    Order Summary
                  </h3>
                  <span className="text-xs font-bold text-stone-500">
                    {totalCount} {totalCount === 1 ? 'piece' : 'pieces'}
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span className="font-bold text-stone-900">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {discountAmount > 0 && promoRule && (
                    <div className="flex items-center justify-between text-emerald-700">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Tag size={14} />
                        <span>{promoRule.code} ({promoRule.value}% off)</span>
                      </span>
                      <span className="font-bold">
                        -₹{discountAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-stone-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Truck size={15} className="text-stone-400" />
                      <span>Express Shipping</span>
                    </span>
                    <span className="font-bold text-emerald-600">
                      {shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString('en-IN')}`}
                    </span>
                  </div>
                </div>

                {subtotal < FREE_SHIPPING_THRESHOLD && subtotal > 0 && (
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 font-medium">
                    Add <strong>₹{Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal).toLocaleString('en-IN')}</strong> more for{' '}
                    <strong>FREE Express Shipping</strong>!
                  </div>
                )}

                {/* Promo Code Redemption */}
                <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2.5">
                  {appliedPromo ? (
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 text-emerald-700 font-bold">
                        <Tag size={14} />
                        <span>
                          <span className="font-mono">{appliedPromo}</span> applied
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        className="text-rose-600 hover:text-rose-700 font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (applyPromoCode(promoInput)) setPromoInput('');
                        }}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Promo code (e.g. SKVAULT15)"
                          className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-stone-900 uppercase outline-none focus:border-stone-900"
                        />
                        <button
                          type="submit"
                          className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-rose-600 text-white text-xs font-bold transition-colors shrink-0"
                        >
                          Apply
                        </button>
                      </form>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-stone-500">
                        <span>Try:</span>
                        {['SKVAULT15', 'SKWELCOME10'].map((code) => (
                          <button
                            key={code}
                            type="button"
                            onClick={() => applyPromoCode(code)}
                            className="px-2 py-0.5 rounded-full bg-white border border-stone-200 hover:border-stone-900 font-mono font-bold text-stone-700 transition-colors"
                          >
                            {code}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="border-t border-stone-200 pt-4 flex items-baseline justify-between">
                  <span className="text-base font-extrabold text-stone-900">Total Payable</span>
                  <span className="text-2xl font-black text-stone-900">
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleProceedToCheckout}
                  className="w-full py-4 px-6 rounded-full bg-rose-600 hover:bg-stone-900 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-rose-600/25 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={17} />
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-stone-500 font-medium pt-1">
                  <ShieldCheck size={15} className="text-emerald-500" />
                  <span>100% Secure Checkout &amp; 30-Day Free Returns</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
