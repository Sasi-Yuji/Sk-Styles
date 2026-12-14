import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  X,
} from 'lucide-react';

export default function WishlistDrawer() {
  const {
    storeSettings,
    wishlist,
    toggleWishlist,
    addToCart,
    setIsWishlistOpen,
    setActiveTab,
    setQuickViewProduct,
  } = useCart();

  const [selectedSizes, setSelectedSizes] = useState({});

  const getSize = (product) =>
    selectedSizes[product.id] || (product.sizes && product.sizes[0]) || 'M';

  const handleMoveToBag = (product) => {
    addToCart(product, getSize(product));
    toggleWishlist(product);
  };

  return (
    <div
      className="fixed inset-0 z-[95] overflow-y-auto bg-gradient-to-b from-stone-100 via-stone-50 to-white"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist"
    >
      {/* Sticky Full-Width Header */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-stone-200/90">
        <div className="w-full px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-sm">
              <Heart size={18} className="fill-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-stone-900 tracking-tight m-0">
                  Saved Wishlist
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-stone-900 text-white">
                  {wishlist.length} {wishlist.length === 1 ? 'piece' : 'pieces'}
                </span>
              </div>
              <p className="text-xs text-stone-500 m-0">
                {storeSettings.storeName} • Your curated wardrobe picks ready to move to bag
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-stone-800 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors"
          >
            <ArrowLeft size={15} />
            <span className="hidden sm:inline">Continue Shopping</span>
            <X size={15} className="sm:hidden" />
          </button>
        </div>
      </header>

      <main className="w-full px-4 sm:px-6 lg:px-10 py-8">
        {wishlist.length === 0 ? (
          <div className="max-w-xl mx-auto my-12 rounded-3xl bg-white border border-stone-200 shadow-sm p-10 sm:p-14 text-center space-y-5">
            <div className="w-20 h-20 rounded-full bg-rose-50 border border-rose-200 text-rose-500 flex items-center justify-center mx-auto">
              <Heart size={34} />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-stone-900 text-white mb-3">
                <Sparkles size={11} className="text-amber-400" />
                <span>YOUR WARDROBE LIST</span>
              </span>
              <h3 className="text-2xl font-black text-stone-900 tracking-tight">
                No Saved Pieces Yet
              </h3>
              <p className="text-sm text-stone-500 mt-1.5">
                Tap the heart icon on any shirt, hoodie, jacket, or Kestrel sneaker to save it here.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsWishlistOpen(false);
                setActiveTab('products');
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-stone-900 hover:bg-rose-600 text-white text-sm font-bold transition-colors shadow-md"
            >
              <span>Explore Store</span>
              <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {wishlist.map((item) => {
              const activeSize = getSize(item);
              return (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white border border-stone-200/90 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setIsWishlistOpen(false);
                      setQuickViewProduct(item);
                    }}
                    className="h-52 w-full bg-gradient-to-b from-stone-100 to-stone-50 p-4 flex items-center justify-center cursor-pointer border-b border-stone-100"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-44 object-contain hover:scale-105 transition-transform duration-300"
                    />
                  </button>

                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-600">
                          {item.category}
                        </span>
                        <span className="text-sm font-black text-stone-900">
                          ₹{Number(item.price || 0).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-stone-900 leading-snug m-0">
                        {item.name}
                      </h3>
                    </div>

                    {item.sizes && item.sizes.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold text-stone-400 mr-1">Size:</span>
                        {item.sizes.map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [item.id]: sz }))
                            }
                            className={`px-2 py-0.5 rounded-md text-[11px] font-bold border transition-colors ${
                              activeSize === sz
                                ? 'bg-stone-900 text-white border-stone-900'
                                : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleMoveToBag(item)}
                        className="flex-1 py-2.5 px-4 rounded-full bg-stone-900 hover:bg-rose-600 text-white text-xs font-extrabold transition-colors inline-flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <ShoppingBag size={14} />
                        <span>Move to Bag</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item)}
                        title="Remove from wishlist"
                        aria-label="Remove from wishlist"
                        className="w-9 h-9 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-500 hover:text-white flex items-center justify-center transition-colors shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
