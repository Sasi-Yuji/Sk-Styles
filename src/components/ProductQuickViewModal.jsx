import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import {
  X,
  Heart,
  ShoppingBag,
  Star,
  Check,
  ShieldCheck,
  Truck,
  Sparkles,
} from 'lucide-react';

export default function ProductQuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    wishlist,
    toggleWishlist,
  } = useCart();

  const [selectedSize, setSelectedSize] = useState('M');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(
        quickViewProduct.sizes && quickViewProduct.sizes.length > 0
          ? quickViewProduct.sizes[0]
          : 'M'
      );
      setAdded(false);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const isFavorited = wishlist.some((item) => item.id === quickViewProduct.id);
  const discountPct =
    quickViewProduct.originalPrice && quickViewProduct.originalPrice > quickViewProduct.price
      ? Math.round(
          ((quickViewProduct.originalPrice - quickViewProduct.price) /
            quickViewProduct.originalPrice) *
            100
        )
      : 0;

  const handleAddToBag = () => {
    addToCart(quickViewProduct, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      className="fixed inset-0 z-[95] bg-stone-900/55 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setQuickViewProduct(null)}
      role="dialog"
      aria-modal="true"
      aria-label={quickViewProduct.name}
    >
      <div
        className="relative w-full max-w-3xl rounded-3xl overflow-hidden bg-white border border-stone-200 shadow-2xl grid grid-cols-1 md:grid-cols-12 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close Quick View"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-stone-900 text-stone-700 hover:text-white border border-stone-200 flex items-center justify-center shadow-sm transition-colors"
        >
          <X size={17} />
        </button>

        {/* Left Visual Studio Frame */}
        <div className="md:col-span-5 relative bg-gradient-to-b from-stone-100 via-stone-50 to-white p-6 sm:p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-stone-200/80 min-h-[260px]">
          <div className="absolute top-4 left-4 flex items-center gap-1.5">
            {quickViewProduct.isHot && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-rose-600 text-white">
                HOT
              </span>
            )}
            {quickViewProduct.isNew && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-stone-900 text-white">
                NEW
              </span>
            )}
            {discountPct > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-600 text-white">
                {discountPct}% OFF
              </span>
            )}
          </div>

          <img
            src={quickViewProduct.image}
            alt={quickViewProduct.name}
            className="max-h-64 w-full object-contain drop-shadow-[0_18px_22px_rgba(15,23,42,0.16)]"
          />
        </div>

        {/* Right Product Details & Size Selector */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5 pr-8">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-stone-100 text-stone-700 border border-stone-200">
                <Sparkles size={10} className="text-amber-500" />
                <span>{quickViewProduct.category}</span>
              </span>
              {quickViewProduct.rating && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-stone-700">
                  <Star size={13} className="fill-amber-400 text-amber-400" />
                  <span>{quickViewProduct.rating}</span>
                  {quickViewProduct.reviews && (
                    <span className="text-stone-400 font-medium">
                      ({quickViewProduct.reviews} reviews)
                    </span>
                  )}
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight leading-snug m-0">
              {quickViewProduct.name}
            </h2>

            {quickViewProduct.description && (
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed m-0">
                {quickViewProduct.description}
              </p>
            )}

            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-2xl sm:text-3xl font-black text-stone-900">
                ₹{Number(quickViewProduct.price || 0).toLocaleString('en-IN')}
              </span>
              {quickViewProduct.originalPrice && (
                <span className="text-sm line-through text-stone-400 font-medium">
                  ₹{Number(quickViewProduct.originalPrice).toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {quickViewProduct.sizes && quickViewProduct.sizes.length > 0 && (
              <div className="pt-2">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2">
                  Select Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[42px] h-10 px-3 rounded-full text-xs font-extrabold border transition-all ${
                        selectedSize === size
                          ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-900'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-2 border-t border-stone-100">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleAddToBag}
                disabled={added}
                className={`flex-1 py-3.5 px-6 rounded-full text-white text-sm font-extrabold transition-all inline-flex items-center justify-center gap-2 shadow-md ${
                  added ? 'bg-emerald-600' : 'bg-stone-900 hover:bg-rose-600'
                }`}
              >
                {added ? (
                  <>
                    <Check size={16} />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} />
                    <span>Add to Bag · ₹{Number(quickViewProduct.price || 0).toLocaleString('en-IN')}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct)}
                aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                  isFavorited
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-stone-50 border-stone-200 text-stone-600 hover:border-stone-900'
                }`}
              >
                <Heart size={18} className={isFavorited ? 'fill-rose-600 text-rose-600' : ''} />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-500 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Truck size={13} className="text-amber-500" />
                <span>Free express shipping over ₹999</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-emerald-600" />
                <span>7-day easy size exchange</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
