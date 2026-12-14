import React, { createContext, useContext, useState, useEffect } from 'react';
import { products as defaultProducts } from '../data/productsData';
import { defaultRailItems } from '../data/railData';
import { trendingOffers as defaultOffers } from '../data/faqData';

const CartContext = createContext();

const PROMO_RULES = {
  SKVAULT15: { code: 'SKVAULT15', type: 'percent', value: 15, minSubtotal: 0, label: '15% Vault Discount' },
  SKSTYLE100: { code: 'SKSTYLE100', type: 'percent', value: 20, minSubtotal: 1499, label: '20% Referral Offer' },
  SKWELCOME10: { code: 'SKWELCOME10', type: 'percent', value: 10, minSubtotal: 0, label: '10% Welcome Offer' },
};

export const DEFAULT_STORE_SETTINGS = {
  storeName: 'SK STYLES',
  tagline: "Men's Apparel",
  logo: '/sk style.png',
  supportEmail: 'kumarsasi9081@gmail.com',
  supportPhone: '+91 95667 26011',
  freeShippingThreshold: 999,
  shippingFee: 99,
  heroBadge: 'COLLECTION 2026 • DRESS & FOOTWEAR COMBO',
  heroEyebrow: 'SK Performance Footwear • 2026 Drop',
  heroTitle: 'Kestrel Vapor Pace 3',
  heroDescription:
    'The Vapor Pace 3 pairs a springy foam core with a featherweight knit, so it gives back on race day and still feels kind on an easy Tuesday jog.',
};

export const ADMIN_CREDENTIALS = {
  email: 'admin@skstyles.com',
  password: 'admin123',
};

export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 99;

function loadStoredJson(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }) {
  // Storefront CMS Settings (Name, Logo, Hero, Shipping)
  const [storeSettings, setStoreSettings] = useState(() => {
    const stored = loadStoredJson('sk_store_settings', {});
    const migratedPhone =
      stored.supportPhone === '+91 98765 43210'
        ? '+91 95667 26011'
        : stored.supportPhone;
    const migratedEmail =
      stored.supportEmail === 'support@skstyles.com'
        ? 'kumarsasi9081@gmail.com'
        : stored.supportEmail;
    return {
      ...DEFAULT_STORE_SETTINGS,
      ...stored,
      ...(migratedPhone ? { supportPhone: migratedPhone } : {}),
      ...(migratedEmail ? { supportEmail: migratedEmail } : {}),
    };
  });

  // Dynamic Products Catalog (Dresses, Apparel & Shoes)
  const [products, setProducts] = useState(() =>
    loadStoredJson('sk_products', defaultProducts)
  );

  // Dynamic 3D Hanger Rail Items
  const [railItems, setRailItems] = useState(() =>
    loadStoredJson('sk_rail_items', defaultRailItems)
  );

  // Dynamic Flash Offers
  const [offers, setOffers] = useState(() =>
    loadStoredJson('sk_offers', defaultOffers)
  );

  // Cart state persisted in localStorage
  const [cart, setCart] = useState(() => loadStoredJson('sk_cart', []));

  // Wishlist state
  const [wishlist, setWishlist] = useState(() => loadStoredJson('sk_wishlist', []));

  // User auth state
  const [user, setUser] = useState(() => loadStoredJson('sk_user', null));

  // Order history state persisted in localStorage
  const [orders, setOrders] = useState(() => loadStoredJson('sk_orders', []));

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
    try {
      localStorage.setItem('sk_store_settings', JSON.stringify(storeSettings));
    } catch {
      // Ignore quota errors on oversized data URLs
    }
    document.title = `${storeSettings.storeName} | ${storeSettings.tagline}`;
  }, [storeSettings]);

  useEffect(() => {
    try {
      localStorage.setItem('sk_products', JSON.stringify(products));
    } catch {
      // Ignore storage errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('sk_rail_items', JSON.stringify(railItems));
    } catch {
      // Ignore storage errors
    }
  }, [railItems]);

  useEffect(() => {
    try {
      localStorage.setItem('sk_offers', JSON.stringify(offers));
    } catch {
      // Ignore storage errors
    }
  }, [offers]);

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

  // --- Admin CMS Actions ---
  const updateStoreSettings = (patch) => {
    setStoreSettings((prev) => ({ ...prev, ...patch }));
  };

  const addProduct = (product) => {
    const newId = Date.now();
    const entry = {
      ...product,
      id: newId,
      price: Number(product.price) || 999,
      originalPrice: product.originalPrice ? Number(product.originalPrice) : undefined,
      rating: Number(product.rating) || 4.8,
      reviews: Number(product.reviews) || 24,
      sizes:
        Array.isArray(product.sizes) && product.sizes.length > 0
          ? product.sizes
          : product.category === 'Shoes'
            ? ['8', '9', '10', '11']
            : ['S', 'M', 'L', 'XL'],
    };
    setProducts((prev) => [entry, ...prev]);
    showToast(`Added "${entry.name}" to store catalog!`, 'success');
    return entry;
  };

  const updateProduct = (id, patch) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              ...patch,
              price: patch.price !== undefined ? Number(patch.price) : p.price,
              originalPrice:
                patch.originalPrice !== undefined
                  ? patch.originalPrice
                    ? Number(patch.originalPrice)
                    : undefined
                  : p.originalPrice,
            }
          : p
      )
    );
    showToast('Product updated!', 'success');
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product removed from catalog', 'info');
  };

  const addRailItem = (item) => {
    const entry = {
      ...item,
      id: `rail-${Date.now()}`,
      details:
        Array.isArray(item.details) && item.details.length > 0
          ? item.details
          : ['Premium Craft', '3D Showroom Piece'],
    };
    setRailItems((prev) => [entry, ...prev]);
    showToast(`Added "${entry.name}" to 3D Rail!`, 'success');
  };

  const updateRailItem = (id, patch) => {
    setRailItems((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
    showToast('3D Rail piece updated!', 'success');
  };

  const deleteRailItem = (id) => {
    setRailItems((prev) => prev.filter((r) => r.id !== id));
    showToast('Removed piece from 3D Rail', 'info');
  };

  const updateOffer = (id, patch) => {
    setOffers((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
              ...o,
              ...patch,
              price: patch.price !== undefined ? Number(patch.price) : o.price,
              originalPrice:
                patch.originalPrice !== undefined ? Number(patch.originalPrice) : o.originalPrice,
              progress: patch.progress !== undefined ? Number(patch.progress) : o.progress,
            }
          : o
      )
    );
    showToast('Offer deal updated!', 'success');
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    showToast(`Order ${orderId} marked as ${status}`, 'success');
  };

  const resetStoreDefaults = () => {
    setStoreSettings(DEFAULT_STORE_SETTINGS);
    setProducts(defaultProducts);
    setRailItems(defaultRailItems);
    setOffers(defaultOffers);
    localStorage.removeItem('sk_store_settings');
    localStorage.removeItem('sk_products');
    localStorage.removeItem('sk_rail_items');
    localStorage.removeItem('sk_offers');
    showToast('Store branding, catalog & rail restored to defaults!', 'info');
  };

  // --- Cart / Wishlist / Auth Actions ---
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

  const login = (email, customName) => {
    const name = (customName && customName.trim()) || email.split('@')[0].toUpperCase();
    const newUser = { email, name, role: 'member' };
    setUser(newUser);
    showToast(`Welcome back, ${name}!`, 'success');
  };

  const loginAdmin = (email, password) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (cleanEmail !== ADMIN_CREDENTIALS.email || password !== ADMIN_CREDENTIALS.password) {
      return { ok: false, error: 'Invalid admin email or password.' };
    }
    const adminUser = {
      email: ADMIN_CREDENTIALS.email,
      name: 'ADMIN',
      role: 'admin',
    };
    setUser(adminUser);
    showToast(`Welcome to ${storeSettings.storeName} Admin Studio!`, 'success');
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    if (activeTab === 'admin') {
      setActiveTab('home');
    }
    showToast('Logged out successfully', 'info');
  };

  const isAdmin = user?.role === 'admin';

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  const promoRule = appliedPromo ? PROMO_RULES[appliedPromo] : null;
  const promoEligible = promoRule ? subtotal >= promoRule.minSubtotal : false;
  const discountAmount =
    promoRule && promoEligible && subtotal > 0
      ? Math.round((subtotal * promoRule.value) / 100)
      : 0;

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const freeThreshold = Number(storeSettings.freeShippingThreshold) || FREE_SHIPPING_THRESHOLD;
  const feeAmount = Number(storeSettings.shippingFee) || STANDARD_SHIPPING_FEE;
  const shipping = subtotal >= freeThreshold || subtotal === 0 ? 0 : feeAmount;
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
    setOrders((prev) => [{ status: 'Processing', ...order }, ...prev].slice(0, 25));
  };

  return (
    <CartContext.Provider
      value={{
        storeSettings,
        updateStoreSettings,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        railItems,
        addRailItem,
        updateRailItem,
        deleteRailItem,
        offers,
        updateOffer,
        resetStoreDefaults,
        cart,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        user,
        isAdmin,
        login,
        loginAdmin,
        logout,
        orders,
        addOrder,
        updateOrderStatus,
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
