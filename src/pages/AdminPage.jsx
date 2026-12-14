import React, { useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import {
  Store,
  Shirt,
  Footprints,
  Layers,
  Tag,
  Package,
  Plus,
  Pencil,
  Trash2,
  Upload,
  RotateCcw,
  ArrowLeft,
  Check,
  Search,
  Sparkles,
  Image as ImageIcon,
  X,
} from 'lucide-react';

const CATEGORIES = ['Shirt', 'Hoodie', 'Jacket', 'T-Shirt', 'Joggers', 'Jean', 'Shoes'];

const PUBLIC_IMAGE_PRESETS = [
  { label: 'Default Logo', path: '/sk style.png' },
  { label: 'Dress Logo', path: '/logo dress.png' },
  { label: 'Green Shirt', path: '/shir.png' },
  { label: 'Casual Shirt', path: '/shirt.png' },
  { label: 'Brown Hoodie', path: '/hood.png' },
  { label: 'Charcoal Hoodie', path: '/Charcoal Grey Urban Motion Hoodie.png' },
  { label: 'Black Denim Jacket', path: '/jack.png' },
  { label: 'Outerwear Jacket', path: '/jk.png' },
  { label: 'Anime T-Shirt', path: '/anime-t-shirt.png' },
  { label: 'Cargo Joggers', path: '/jojoj.png' },
  { label: 'Blue Jeans', path: '/jean.png' },
  { label: 'Washed Jeans', path: '/jeanj.png' },
  { label: 'Kestrel Onyx', path: '/onyx.png' },
  { label: 'Kestrel Cobalt', path: '/cobalt.webp' },
  { label: 'Kestrel Cloud', path: '/cloud.webp' },
  { label: 'Street Runner', path: '/onyx-34.png' },
];

function readFileAsDataUrl(file, callback) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') callback(reader.result);
  };
  reader.readAsDataURL(file);
}

export default function AdminPage() {
  const {
    isAdmin,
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
    orders,
    updateOrderStatus,
    resetStoreDefaults,
    setActiveTab,
    showToast,
  } = useCart();

  const [section, setSection] = useState('branding'); // 'branding' | 'catalog' | 'rail' | 'offers' | 'orders'
  const [confirmReset, setConfirmReset] = useState(false);

  // Catalog filters & editing
  const [catFilter, setCatFilter] = useState('all');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState(null); // product object or 'new'
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Shirt',
    price: 1499,
    originalPrice: 2199,
    image: '/shir.png',
    description: '',
    sizesText: 'S, M, L, XL',
    isNew: true,
    isHot: false,
  });

  // Rail editing
  const [editingRail, setEditingRail] = useState(null); // rail item or 'new'
  const [railForm, setRailForm] = useState({
    name: '',
    kind: 'shirt',
    color: '#0f172a',
    trim: '#1e293b',
    tag: '₹1,499',
    image: '/shir.png',
    hanger: 'wood',
    description: '',
  });

  // Offer editing
  const [editingOffer, setEditingOffer] = useState(null);
  const [offerForm, setOfferForm] = useState({
    title: '',
    badge: '',
    discountText: '',
    price: 999,
    originalPrice: 1499,
    progress: 70,
    image: '/tmen.webp',
    description: '',
  });

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const catOk = catFilter === 'all' || p.category.toLowerCase() === catFilter.toLowerCase();
      const q = catalogSearch.trim().toLowerCase();
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, catFilter, catalogSearch]);

  const openNewProduct = () => {
    setEditingProduct('new');
    setProductForm({
      name: '',
      category: 'Shirt',
      price: 1499,
      originalPrice: 2199,
      image: '/shir.png',
      description: '',
      sizesText: 'S, M, L, XL',
      isNew: true,
      isHot: false,
    });
  };

  const openEditProduct = (p) => {
    setEditingProduct(p);
    setProductForm({
      name: p.name || '',
      category: p.category || 'Shirt',
      price: p.price || 999,
      originalPrice: p.originalPrice || '',
      image: p.image || '/shir.png',
      description: p.description || '',
      sizesText: Array.isArray(p.sizes) ? p.sizes.join(', ') : 'S, M, L, XL',
      isNew: !!p.isNew,
      isHot: !!p.isHot,
    });
  };

  const saveProductForm = (e) => {
    e.preventDefault();
    if (!productForm.name.trim()) {
      showToast('Please enter a product name.', 'warning');
      return;
    }
    const sizes = productForm.sizesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: productForm.name.trim(),
      category: productForm.category,
      price: Number(productForm.price) || 999,
      originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : undefined,
      image: productForm.image.trim() || '/shir.png',
      description: productForm.description.trim(),
      sizes,
      isNew: productForm.isNew,
      isHot: productForm.isHot,
    };

    if (editingProduct === 'new') {
      addProduct(payload);
    } else if (editingProduct?.id) {
      updateProduct(editingProduct.id, payload);
    }
    setEditingProduct(null);
  };

  const openNewRail = () => {
    setEditingRail('new');
    setRailForm({
      name: '',
      kind: 'shirt',
      color: '#1e293b',
      trim: '#0f172a',
      tag: '₹1,499',
      image: '/shir.png',
      hanger: 'wood',
      description: '',
    });
  };

  const openEditRail = (item) => {
    setEditingRail(item);
    setRailForm({
      name: item.name || '',
      kind: item.kind || 'shirt',
      color: item.color || '#1e293b',
      trim: item.trim || '#0f172a',
      tag: item.tag || '₹1,499',
      image: item.image || '/shir.png',
      hanger: item.hanger || 'wood',
      description: item.description || '',
    });
  };

  const saveRailForm = (e) => {
    e.preventDefault();
    if (!railForm.name.trim()) {
      showToast('Please enter a garment name for the 3D rail.', 'warning');
      return;
    }
    if (editingRail === 'new') {
      addRailItem(railForm);
    } else if (editingRail?.id) {
      updateRailItem(editingRail.id, railForm);
    }
    setEditingRail(null);
  };

  const openEditOffer = (offer) => {
    setEditingOffer(offer);
    setOfferForm({
      title: offer.title || '',
      badge: offer.badge || '',
      discountText: offer.discountText || '',
      price: offer.price || 999,
      originalPrice: offer.originalPrice || 1499,
      progress: offer.progress || 70,
      image: offer.image || '/tmen.webp',
      description: offer.description || '',
    });
  };

  const saveOfferForm = (e) => {
    e.preventDefault();
    if (!offerForm.title.trim()) {
      showToast('Please enter an offer title.', 'warning');
      return;
    }
    if (editingOffer?.id) {
      updateOffer(editingOffer.id, offerForm);
    }
    setEditingOffer(null);
  };

  const navTabs = [
    { id: 'branding', label: 'Store Name & Logo', icon: Store },
    { id: 'catalog', label: `Dresses & Shoes (${products.length})`, icon: Shirt },
    { id: 'rail', label: `3D Hanger Rail (${railItems.length})`, icon: Layers },
    { id: 'offers', label: `Flash Offers (${offers.length})`, icon: Tag },
    { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
  ];

  if (!isAdmin) {
    return (
      <div className="min-h-[calc(100vh-70px)] bg-gradient-to-b from-stone-100 via-stone-50 to-white flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl bg-white border border-stone-200 shadow-lg p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto">
            <Store size={26} />
          </div>
          <h2 className="text-xl font-black text-stone-900 m-0">Admin Access Required</h2>
          <p className="text-xs sm:text-sm text-stone-500 m-0">
            Sign in with your store admin credentials on the Login page to manage store branding, dresses, and shoes.
          </p>
          <button
            type="button"
            onClick={() => setActiveTab('login')}
            className="px-6 py-3 rounded-full bg-rose-600 hover:bg-stone-900 text-white text-sm font-extrabold transition-colors shadow-md"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-70px)] bg-gradient-to-b from-stone-100 via-stone-50 to-white">
      {/* Main Full-Width Studio Grid (Single Site Navbar Above) */}
      <div className="w-full px-4 sm:px-6 lg:px-10 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation Sidebar */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
          <div className="rounded-3xl bg-white border border-stone-200/90 p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-stone-900 text-white">
                <Sparkles size={10} className="text-amber-400" />
                <span>Admin Studio</span>
              </span>
            </div>
            <h1 className="text-lg font-black text-stone-900 tracking-tight m-0">
              Store Management
            </h1>
            <p className="text-xs text-stone-500 m-0 leading-relaxed">
              Edit {storeSettings.storeName} name, logo, dresses, shoes, 3D rail &amp; offers live.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setActiveTab('home')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold text-white bg-stone-900 hover:bg-rose-600 transition-colors"
              >
                <ArrowLeft size={13} />
                <span>Live Store</span>
              </button>
              {confirmReset ? (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-[11px]">
                  <span className="font-bold text-rose-700">Reset?</span>
                  <button
                    type="button"
                    onClick={() => {
                      resetStoreDefaults();
                      setConfirmReset(false);
                    }}
                    className="px-2 py-0.5 rounded-full bg-rose-600 text-white font-bold"
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2 py-0.5 rounded-full bg-white text-stone-700 font-bold border border-stone-200"
                  >
                    No
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  title="Reset Store Defaults"
                  className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full text-xs font-bold text-stone-700 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors"
                >
                  <RotateCcw size={13} />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <nav className="rounded-3xl bg-white border border-stone-200/90 p-3 shadow-sm flex lg:flex-col gap-1.5 overflow-x-auto">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = section === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSection(tab.id)}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all text-left shrink-0 ${
                    active
                      ? 'bg-stone-900 text-white shadow-sm'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <Icon size={16} className={active ? 'text-amber-400' : 'text-stone-400'} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Studio Content Area */}
        <main className="lg:col-span-9 space-y-6">
          {/* ==================== 1. STORE BRANDING & HERO ==================== */}
          {section === 'branding' && (
            <div className="space-y-6">
              {/* Live Brand Preview Banner */}
              <div className="rounded-3xl bg-slate-950 text-white p-6 sm:p-8 border border-white/10 shadow-xl flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <img
                    src={storeSettings.logo || '/sk style.png'}
                    alt={storeSettings.storeName}
                    className="w-14 h-14 rounded-2xl bg-white p-1.5 object-contain shadow-md"
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 block">
                      Live Navbar Preview
                    </span>
                    <div className="text-2xl font-black tracking-wide leading-tight">
                      {storeSettings.storeName}
                      <span className="text-rose-500">•</span>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      {storeSettings.tagline}
                    </span>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[11px] font-bold text-emerald-400 block">
                    Changes save automatically
                  </span>
                  <span className="text-xs text-slate-400">
                    Visible in Navbar, Footer, Cart &amp; Checkout
                  </span>
                </div>
              </div>

              {/* Brand Identity Form */}
              <div className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-8 shadow-sm space-y-6">
                <div>
                  <h2 className="text-lg font-black text-stone-900 tracking-tight m-0">
                    Store Name, Logo &amp; Contact
                  </h2>
                  <p className="text-xs text-stone-500 mt-1 mb-0">
                    Update your brand name, tagline, logo image, and shipping rules across the entire website.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      Store Name
                    </label>
                    <input
                      type="text"
                      value={storeSettings.storeName}
                      onChange={(e) => updateStoreSettings({ storeName: e.target.value })}
                      placeholder="SK STYLES"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm font-semibold text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      Store Tagline
                    </label>
                    <input
                      type="text"
                      value={storeSettings.tagline}
                      onChange={(e) => updateStoreSettings({ tagline: e.target.value })}
                      placeholder="Men's Apparel"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      Store Logo (Upload or Enter Image Path / URL)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="text"
                        value={storeSettings.logo}
                        onChange={(e) => updateStoreSettings({ logo: e.target.value })}
                        placeholder="/sk style.png"
                        className="flex-1 px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                      />
                      <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-rose-600 text-white text-xs font-bold cursor-pointer transition-colors shrink-0">
                        <Upload size={14} />
                        <span>Upload Logo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            readFileAsDataUrl(e.target.files?.[0], (url) => {
                              updateStoreSettings({ logo: url });
                              showToast('New store logo uploaded!', 'success');
                            })
                          }
                        />
                      </label>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-2.5">
                      <span className="text-[11px] font-semibold text-stone-400">Quick presets:</span>
                      {[
                        { label: 'SK Crest', path: '/sk style.png' },
                        { label: 'Dress Mark', path: '/logo dress.png' },
                        { label: 'Atelier Emblem', path: '/logo.jpg' },
                      ].map((preset) => (
                        <button
                          key={preset.path}
                          type="button"
                          onClick={() => updateStoreSettings({ logo: preset.path })}
                          className="px-2.5 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-[11px] font-bold text-stone-700 border border-stone-200 transition-colors"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      Support Email
                    </label>
                    <input
                      type="email"
                      value={storeSettings.supportEmail}
                      onChange={(e) => updateStoreSettings({ supportEmail: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      Support Phone
                    </label>
                    <input
                      type="text"
                      value={storeSettings.supportPhone}
                      onChange={(e) => updateStoreSettings({ supportPhone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      Free Shipping Threshold (₹)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={storeSettings.freeShippingThreshold}
                      onChange={(e) =>
                        updateStoreSettings({ freeShippingThreshold: Number(e.target.value) || 0 })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      Standard Shipping Fee (₹)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={storeSettings.shippingFee}
                      onChange={(e) =>
                        updateStoreSettings({ shippingFee: Number(e.target.value) || 0 })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                    />
                  </div>
                </div>
              </div>

              {/* Home Hero Content Form */}
              <div className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-8 shadow-sm space-y-4">
                <div>
                  <h2 className="text-lg font-black text-stone-900 tracking-tight m-0">
                    Home Hero Sneaker &amp; Banner Copy
                  </h2>
                  <p className="text-xs text-stone-500 mt-1 mb-0">
                    Customize the headline and eyebrow copy displayed on the Home Hero section.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      Top Announcement Pill
                    </label>
                    <input
                      type="text"
                      value={storeSettings.heroBadge}
                      onChange={(e) => updateStoreSettings({ heroBadge: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      Hero Eyebrow
                    </label>
                    <input
                      type="text"
                      value={storeSettings.heroEyebrow}
                      onChange={(e) => updateStoreSettings({ heroEyebrow: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      Hero Product Title
                    </label>
                    <input
                      type="text"
                      value={storeSettings.heroTitle}
                      onChange={(e) => updateStoreSettings({ heroTitle: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm font-bold text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      Hero Description
                    </label>
                    <textarea
                      rows={2}
                      value={storeSettings.heroDescription}
                      onChange={(e) => updateStoreSettings({ heroDescription: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 resize-y"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 2. DRESSES & SHOES CATALOG ==================== */}
          {section === 'catalog' && (
            <div className="space-y-5">
              {/* Top Action & Filter Bar */}
              <div className="rounded-3xl bg-white border border-stone-200/90 p-5 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-black text-stone-900 tracking-tight m-0">
                      Dresses, Apparel &amp; Shoes Catalog
                    </h2>
                    <p className="text-xs text-stone-500 mt-0.5 mb-0">
                      Add new pieces, update prices, swap photos, or remove items from your store.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={openNewProduct}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-600 hover:bg-stone-900 text-white text-xs sm:text-sm font-extrabold shadow-md transition-colors"
                  >
                    <Plus size={16} />
                    <span>Add Dress / Shoe</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {['all', ...CATEGORIES].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCatFilter(cat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                          catFilter === cat
                            ? 'bg-stone-900 text-white'
                            : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                        }`}
                      >
                        {cat === 'all' ? 'All' : cat}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      type="text"
                      value={catalogSearch}
                      onChange={(e) => setCatalogSearch(e.target.value)}
                      placeholder="Filter catalog..."
                      className="w-full pl-8 pr-3 py-2 rounded-full bg-stone-50 border border-stone-200 text-xs text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                    />
                  </div>
                </div>
              </div>

              {/* Catalog Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-3xl bg-white border border-stone-200/90 p-4 shadow-sm flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-20 h-20 rounded-2xl bg-stone-100 border border-stone-200 p-1.5 shrink-0 flex items-center justify-center">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-stone-100 text-stone-700 border border-stone-200 inline-flex items-center gap-1">
                            {p.category === 'Shoes' ? (
                              <Footprints size={10} />
                            ) : (
                              <Shirt size={10} />
                            )}
                            {p.category}
                          </span>
                          {p.isNew && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-stone-900 text-white">
                              NEW
                            </span>
                          )}
                          {p.isHot && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-rose-600 text-white">
                              HOT
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-extrabold text-stone-900 leading-snug m-0 line-clamp-2">
                          {p.name}
                        </h3>
                        <div className="flex items-baseline gap-2 mt-1">
                          <strong className="text-sm font-black text-stone-900">
                            ₹{Number(p.price || 0).toLocaleString('en-IN')}
                          </strong>
                          {p.originalPrice && (
                            <span className="text-xs line-through text-stone-400">
                              ₹{Number(p.originalPrice).toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-stone-100">
                      <span className="text-[11px] text-stone-500 truncate">
                        Sizes: {Array.isArray(p.sizes) ? p.sizes.join(', ') : 'M'}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditProduct(p)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-stone-100 hover:bg-stone-900 text-stone-800 hover:text-white text-xs font-bold transition-colors"
                        >
                          <Pencil size={12} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(p.id)}
                          aria-label={`Delete ${p.name}`}
                          className="w-8 h-8 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-500 hover:text-white flex items-center justify-center transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 3. 3D HANGER RAIL ==================== */}
          {section === 'rail' && (
            <div className="space-y-5">
              <div className="rounded-3xl bg-white border border-stone-200/90 p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-stone-900 tracking-tight m-0">
                    3D Clothing Rail Pieces
                  </h2>
                  <p className="text-xs text-stone-500 mt-0.5 mb-0">
                    Manage the garments hanging on your interactive Home Page 3D rail showroom.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openNewRail}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-900 hover:bg-rose-600 text-white text-xs sm:text-sm font-extrabold transition-colors"
                >
                  <Plus size={16} />
                  <span>Add Rail Piece</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {railItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-3xl bg-white border border-stone-200/90 p-4 shadow-sm flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-16 h-16 rounded-2xl bg-stone-100 border border-stone-200 p-1.5 shrink-0 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span
                            className="w-3 h-3 rounded-full border border-stone-300 shrink-0"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
                            {item.kind} · {item.tag}
                          </span>
                        </div>
                        <h3 className="text-sm font-extrabold text-stone-900 truncate m-0">
                          {item.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditRail(item)}
                        className="px-3 py-1.5 rounded-full bg-stone-100 hover:bg-stone-900 text-stone-800 hover:text-white text-xs font-bold transition-colors inline-flex items-center gap-1"
                      >
                        <Pencil size={12} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteRailItem(item.id)}
                        aria-label={`Delete ${item.name}`}
                        className="w-8 h-8 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-500 hover:text-white flex items-center justify-center transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 4. FLASH OFFERS ==================== */}
          {section === 'offers' && (
            <div className="space-y-5">
              <div className="rounded-3xl bg-white border border-stone-200/90 p-5 shadow-sm">
                <h2 className="text-lg font-black text-stone-900 tracking-tight m-0">
                  Flash Offers &amp; Vault Deals
                </h2>
                <p className="text-xs text-stone-500 mt-0.5 mb-0">
                  Update prices, badges, and images for the deals shown on the Offers page.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {offers.map((offer) => (
                  <div
                    key={offer.id}
                    className="rounded-3xl bg-white border border-stone-200/90 p-5 shadow-sm flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={offer.image}
                        alt={offer.title}
                        className="w-16 h-16 rounded-2xl bg-stone-100 p-1.5 border border-stone-200 object-contain shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 text-rose-700 mb-1">
                          {offer.badge}
                        </span>
                        <h3 className="text-sm font-extrabold text-stone-900 truncate m-0">
                          {offer.title}
                        </h3>
                        <p className="text-xs text-stone-500 m-0 mt-0.5">
                          <strong className="text-stone-900">
                            ₹{Number(offer.price || 0).toLocaleString('en-IN')}
                          </strong>{' '}
                          <span className="line-through">
                            ₹{Number(offer.originalPrice || 0).toLocaleString('en-IN')}
                          </span>{' '}
                          · {offer.progress}% claimed
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openEditOffer(offer)}
                      className="px-3.5 py-2 rounded-full bg-stone-100 hover:bg-stone-900 text-stone-800 hover:text-white text-xs font-bold transition-colors inline-flex items-center gap-1 shrink-0"
                    >
                      <Pencil size={12} />
                      <span>Edit</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 5. ORDERS MANAGEMENT ==================== */}
          {section === 'orders' && (
            <div className="space-y-5">
              <div className="rounded-3xl bg-white border border-stone-200/90 p-5 shadow-sm">
                <h2 className="text-lg font-black text-stone-900 tracking-tight m-0">
                  Customer Orders ({orders.length})
                </h2>
                <p className="text-xs text-stone-500 mt-0.5 mb-0">
                  Track incoming checkouts and update dispatch status.
                </p>
              </div>

              {orders.length === 0 ? (
                <div className="rounded-3xl bg-white border border-stone-200 p-10 text-center space-y-2">
                  <Package size={32} className="text-stone-400 mx-auto" />
                  <h3 className="text-base font-extrabold text-stone-900 m-0">No Orders Yet</h3>
                  <p className="text-xs text-stone-500 m-0">
                    Orders placed through Checkout will appear here for fulfillment updates.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="rounded-3xl bg-white border border-stone-200/90 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <strong className="text-sm font-black text-stone-900">{ord.id}</strong>
                          <span className="text-xs text-stone-500">{ord.date}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-stone-100 text-stone-700">
                            {ord.paymentMethod || 'card'}
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 m-0">
                          {ord.items?.map((i) => `${i.name} (${i.size}×${i.qty})`).join(', ')}
                        </p>
                        {ord.city && (
                          <span className="text-[11px] text-stone-400 block">
                            Destination: {ord.city}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <strong className="text-base font-black text-stone-900">
                          ₹{Number(ord.total || 0).toLocaleString('en-IN')}
                        </strong>
                        <select
                          value={ord.status || 'Processing'}
                          onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                          className="px-3 py-1.5 rounded-full bg-stone-100 border border-stone-200 text-xs font-bold text-stone-900 outline-none"
                        >
                          <option value="Processing">Processing</option>
                          <option value="Dispatched">Dispatched</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* ==================== MODAL: ADD / EDIT PRODUCT ==================== */}
      {editingProduct && (
        <div
          className="fixed inset-0 z-[105] bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setEditingProduct(null)}
        >
          <form
            onSubmit={saveProductForm}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-white border border-stone-200 shadow-2xl p-6 sm:p-8 space-y-4 my-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-stone-900 m-0">
                {editingProduct === 'new' ? 'Add New Dress / Shoe' : 'Edit Product'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="e.g. Classic Linen Dress Shirt"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Category
                </label>
                <select
                  value={productForm.category}
                  onChange={(e) => {
                    const cat = e.target.value;
                    setProductForm((prev) => ({
                      ...prev,
                      category: cat,
                      sizesText:
                        cat === 'Shoes'
                          ? '8, 9, 10, 11'
                          : cat === 'Jean' || cat === 'Joggers'
                            ? '30, 32, 34, 36'
                            : 'S, M, L, XL',
                    }));
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Sizes (comma separated)
                </label>
                <input
                  type="text"
                  value={productForm.sizesText}
                  onChange={(e) => setProductForm({ ...productForm, sizesText: e.target.value })}
                  placeholder="S, M, L, XL"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Selling Price (₹) *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={productForm.price}
                  onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Original MRP (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={productForm.originalPrice}
                  onChange={(e) =>
                    setProductForm({ ...productForm, originalPrice: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Product Image (Upload or Path / URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={productForm.image}
                    onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                    placeholder="/shir.png"
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                  />
                  <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-rose-600 text-white text-xs font-bold cursor-pointer transition-colors shrink-0">
                    <ImageIcon size={14} />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        readFileAsDataUrl(e.target.files?.[0], (url) =>
                          setProductForm((prev) => ({ ...prev, image: url }))
                        )
                      }
                    />
                  </label>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {PUBLIC_IMAGE_PRESETS.slice(2).map((img) => (
                    <button
                      key={img.path}
                      type="button"
                      onClick={() => setProductForm({ ...productForm, image: img.path })}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors ${
                        productForm.image === img.path
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'bg-stone-100 text-stone-700 border-stone-200'
                      }`}
                    >
                      {img.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={productForm.description}
                  onChange={(e) =>
                    setProductForm({ ...productForm, description: e.target.value })
                  }
                  placeholder="Material, fit, and key details..."
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900 resize-y"
                />
              </div>

              <div className="sm:col-span-2 flex items-center gap-5 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isNew}
                    onChange={(e) => setProductForm({ ...productForm, isNew: e.target.checked })}
                    className="accent-stone-900"
                  />
                  <span>Mark as NEW</span>
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isHot}
                    onChange={(e) => setProductForm({ ...productForm, isHot: e.target.checked })}
                    className="accent-rose-600"
                  />
                  <span>Mark as HOT</span>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2.5 rounded-full bg-stone-100 text-stone-700 text-xs font-bold hover:bg-stone-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-stone-900 hover:bg-rose-600 text-white text-xs font-extrabold transition-colors"
              >
                <Check size={14} />
                <span>{editingProduct === 'new' ? 'Add Product' : 'Save Changes'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== MODAL: ADD / EDIT RAIL ITEM ==================== */}
      {editingRail && (
        <div
          className="fixed inset-0 z-[105] bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setEditingRail(null)}
        >
          <form
            onSubmit={saveRailForm}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white border border-stone-200 shadow-2xl p-6 sm:p-8 space-y-4 my-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-stone-900 m-0">
                {editingRail === 'new' ? 'Add 3D Rail Garment' : 'Edit 3D Rail Garment'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingRail(null)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Garment Name *
                </label>
                <input
                  type="text"
                  required
                  value={railForm.name}
                  onChange={(e) => setRailForm({ ...railForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Garment Silhouette
                </label>
                <select
                  value={railForm.kind}
                  onChange={(e) => setRailForm({ ...railForm, kind: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                >
                  <option value="shirt">Shirt</option>
                  <option value="hoodie">Hoodie</option>
                  <option value="jacket">Jacket</option>
                  <option value="tee">T-Shirt</option>
                  <option value="knit">Joggers / Knit</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Price Tag Label
                </label>
                <input
                  type="text"
                  value={railForm.tag}
                  onChange={(e) => setRailForm({ ...railForm, tag: e.target.value })}
                  placeholder="₹1,499"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Fabric Swatch Color
                </label>
                <input
                  type="color"
                  value={railForm.color}
                  onChange={(e) => setRailForm({ ...railForm, color: e.target.value })}
                  className="w-full h-10 rounded-xl bg-stone-50 border border-stone-200 p-1 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Hanger Style
                </label>
                <select
                  value={railForm.hanger}
                  onChange={(e) => setRailForm({ ...railForm, hanger: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                >
                  <option value="wood">Wood Hanger</option>
                  <option value="hook-only">Hook Only</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Image Path / Upload
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={railForm.image}
                    onChange={(e) => setRailForm({ ...railForm, image: e.target.value })}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-bold cursor-pointer">
                    <Upload size={13} />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        readFileAsDataUrl(e.target.files?.[0], (url) =>
                          setRailForm((prev) => ({ ...prev, image: url }))
                        )
                      }
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setEditingRail(null)}
                className="px-4 py-2.5 rounded-full bg-stone-100 text-stone-700 text-xs font-bold hover:bg-stone-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-stone-900 hover:bg-rose-600 text-white text-xs font-extrabold transition-colors"
              >
                <Check size={14} />
                <span>Save Rail Piece</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== MODAL: EDIT OFFER ==================== */}
      {editingOffer && (
        <div
          className="fixed inset-0 z-[105] bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setEditingOffer(null)}
        >
          <form
            onSubmit={saveOfferForm}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white border border-stone-200 shadow-2xl p-6 sm:p-8 space-y-4 my-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-stone-900 m-0">Edit Flash Offer</h3>
              <button
                type="button"
                onClick={() => setEditingOffer(null)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Deal Title *
                </label>
                <input
                  type="text"
                  required
                  value={offerForm.title}
                  onChange={(e) => setOfferForm({ ...offerForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Badge
                </label>
                <input
                  type="text"
                  value={offerForm.badge}
                  onChange={(e) => setOfferForm({ ...offerForm, badge: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Claimed (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={offerForm.progress}
                  onChange={(e) => setOfferForm({ ...offerForm, progress: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Offer Price (₹)
                </label>
                <input
                  type="number"
                  min="1"
                  value={offerForm.price}
                  onChange={(e) => setOfferForm({ ...offerForm, price: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Original Price (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={offerForm.originalPrice}
                  onChange={(e) => setOfferForm({ ...offerForm, originalPrice: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 outline-none focus:bg-white focus:border-stone-900"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setEditingOffer(null)}
                className="px-4 py-2.5 rounded-full bg-stone-100 text-stone-700 text-xs font-bold hover:bg-stone-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-stone-900 hover:bg-rose-600 text-white text-xs font-extrabold transition-colors"
              >
                <Check size={14} />
                <span>Save Offer</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
