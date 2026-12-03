import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const PROMO_RULES = {
  SKVAULT15: { code: 'SKVAULT15', type: 'percent', value: 15, minSubtotal: 0, label: '15% Vault Discount' },
  SKSTYLE100: { code: 'SKSTYLE100', type: 'percent', value: 20, minSubtotal: 1499, label: '20% Referral Offer' },
  SKWELCOME10: { code: 'SKWELCOME10', type: 'percent', value: 10, minSubtotal: 0, label: '10% Welcome Offer' },
};

export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 99;

export function CartProvider({ children }) {
  // Cart state persisted in localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('sk_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist state
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('sk_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // User auth state
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sk_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Order history state persisted in localStorage
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('sk_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Applied promo code state
  const [appliedPromo, setAppliedPromo] = useState(() => {
    try {
      const saved = localStorage.getItem('sk_promo');
      return saved && PROMO_RULES[saved] ? saved : '';
    } catch {
      return '';
    }
  });

  // Active page navigation
  const [activeTab, setActiveTab] = useState('home');

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Drawers & Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Toast notification system
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem('sk_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sk_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('sk_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (appliedPromo) {
      localStorage.setItem('sk_promo', appliedPromo);
    } else {
      localStorage.removeItem('sk_promo');
    }
  }, [appliedPromo]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('sk_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('sk_user');
    }
  }, [user]);

  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (product, size = 'M') => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.size === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], qty: updated[existingIndex].qty + 1 };
        return updated;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          size,
          qty: 1,
        },
      ];
    });
    showToast(`Added "${product.name}" to cart!`, 'success');
  };

  const updateQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id && item.size === size) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (id, size) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.size === size)));
    showToast('Item removed from cart', 'info');
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo('');
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      showToast(`Removed "${product.name}" from wishlist`, 'info');
    } else {
      setWishlist((prev) => [...prev, product]);
      showToast(`Added "${product.name}" to wishlist ❤️`, 'success');
    }
  };

  const login = (email) => {
    const name = email.split('@')[0].toUpperCase();
    const newUser = { email, name };
    setUser(newUser);
    showToast(`Welcome back, ${name}!`, 'success');
  };

  const logout = () => {
    setUser(null);
    showToast('Logged out successfully', 'info');
  };

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  const promoRule = appliedPromo ? PROMO_RULES[appliedPromo] : null;
  const promoEligible = promoRule ? subtotal >= promoRule.minSubtotal : false;
  const discountAmount =
    promoRule && promoEligible && subtotal > 0
      ? Math.round((subtotal * promoRule.value) / 100)
      : 0;

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shipping =
    subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const grandTotal = discountedSubtotal + shipping;

  const applyPromoCode = (rawCode) => {
    const code = (rawCode || '').trim().toUpperCase();
    if (!code) {
      showToast('Enter a promo code first (e.g. SKVAULT15).', 'warning');
      return false;
    }
    const rule = PROMO_RULES[code];
    if (!rule) {
      showToast(`Invalid promo code "${code}". Try SKVAULT15 or SKWELCOME10.`, 'warning');
      return false;
    }
    if (subtotal < rule.minSubtotal) {
      showToast(
        `${code} requires a minimum bag subtotal of ₹${rule.minSubtotal.toLocaleString('en-IN')}.`,
        'warning'
      );
      return false;
    }
    setAppliedPromo(code);
    showToast(`Applied ${code} (${rule.label})!`, 'success');
    return true;
  };

  const removePromoCode = () => {
    setAppliedPromo('');
    showToast('Promo code removed', 'info');
  };

  const addOrder = (order) => {
    setOrders((prev) => [order, ...prev].slice(0, 15));
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        user,
        login,
        logout,
        orders,
        addOrder,
        appliedPromo,
        promoRule,
        discountAmount,
        applyPromoCode,
        removePromoCode,
        activeTab,
        setActiveTab,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        quickViewProduct,
        setQuickViewProduct,
        toasts,
        showToast,
        removeToast,
        totalCount,
        subtotal,
        shipping,
        grandTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
