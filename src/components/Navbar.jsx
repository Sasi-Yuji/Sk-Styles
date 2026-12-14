import React, { useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { LimelightNav } from '@/components/ui/limelight-nav';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  User, 
  Menu, 
  X, 
  Home, 
  Info, 
  Tag, 
  LogOut,
  Sparkles,
  Mail,
  SlidersHorizontal
} from 'lucide-react';

export default function Navbar() {
  const { 
    storeSettings,
    activeTab, 
    setActiveTab, 
    searchQuery, 
    setSearchQuery, 
    totalCount, 
    wishlist, 
    setIsCartOpen,
    setIsWishlistOpen,
    user,
    isAdmin,
    logout
  } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = useMemo(
    () => [
      { id: 'home', icon: <Home />, label: 'Store' },
      { id: 'products', icon: <ShoppingBag />, label: 'Product' },
      { id: 'about', icon: <Info />, label: 'About Us' },
      { id: 'offers', icon: <Tag />, label: 'Offers' },
      { id: 'collections', icon: <Sparkles />, label: 'Collections' },
      { id: 'contact', icon: <Mail />, label: 'Contact Us' },
    ],
    []
  );

  const normalizedTab = activeTab === 'showcase' ? 'collections' : activeTab;
  const activeNavIndex = navItems.findIndex((item) => item.id === normalizedTab);

  return (
    <>
      <header className="site-navbar">
        <div className="navbar-inner">
          {/* Brand Logo & Name */}
          <div className="brand-section" onClick={() => handleNavClick('home')}>
            <img
              src={storeSettings.logo || '/sk style.png'}
              alt={storeSettings.storeName}
              className="brand-logo-img"
            />
            <div className="brand-text-block">
              <span className="brand-name">
                {storeSettings.storeName}<span className="brand-dot">•</span>
              </span>
              <span className="brand-tagline">{storeSettings.tagline}</span>
            </div>
          </div>

          {/* Desktop Limelight Navigation */}
          <LimelightNav
            items={navItems}
            activeIndex={activeNavIndex}
            onTabChange={(index) => {
              const target = navItems[index];
              if (target) handleNavClick(String(target.id));
            }}
            showLabels
            aria-label="Main Navigation"
            className="hidden min-[869px]:inline-flex h-12 rounded-full bg-white/[0.06] border border-white/10 text-slate-100 px-1.5 min-[1200px]:px-2 shrink-0"
            iconContainerClassName="px-2.5 min-[1200px]:px-3 py-0 gap-1.5 text-slate-300 hover:text-white transition-colors"
            iconClassName="w-4 h-4"
            labelClassName="hidden min-[1180px]:inline text-[0.8rem] font-semibold tracking-tight whitespace-nowrap"
            limelightClassName="bg-[#e63946] shadow-[0_36px_14px_rgba(230,57,70,0.65)] w-11 h-[4px]"
            beamClassName="from-[#e63946]/35 h-11 top-[4px]"
          />

          {/* Search Bar */}
          <div className="nav-search-container">
            <Search className="nav-search-icon" size={16} />
            <input
              type="text"
              placeholder="Search shirts, hoodies, jeans..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'products') setActiveTab('products');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (activeTab !== 'products') setActiveTab('products');
                  setTimeout(() => {
                    document.getElementById('products-catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }, 80);
                }
              }}
              className="nav-search-input"
            />
            {searchQuery && (
              <button 
                className="nav-search-clear" 
                onClick={() => setSearchQuery('')}
                title="Clear"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Actions: Wishlist, Cart, User Profile */}
          <div className="navbar-actions">
            {/* Wishlist */}
            <button 
              className="icon-action-btn"
              onClick={() => setIsWishlistOpen((prev) => !prev)}
              title={`Wishlist (${wishlist.length} saved)`}
              aria-label="Open Wishlist"
            >
              <Heart size={19} className={wishlist.length > 0 ? 'text-red-500 fill-red-500' : ''} />
              {wishlist.length > 0 && (
                <span className="action-count-pill wishlist-pill">{wishlist.length}</span>
              )}
            </button>

            {/* Shopping Bag */}
            <button 
              className="icon-action-btn"
              onClick={() => setIsCartOpen((prev) => !prev)}
              title="Shopping Cart"
            >
              <ShoppingBag size={19} />
              {totalCount > 0 && (
                <span className="action-count-pill cart-pill">{totalCount}</span>
              )}
            </button>

            {/* Admin Panel Button (Visible only to signed-in Admin) */}
            {isAdmin && (
              <button
                type="button"
                className={`icon-action-btn ${activeTab === 'admin' ? '!bg-rose-600 !text-white !border-rose-500' : ''}`}
                onClick={() => handleNavClick('admin')}
                title="Admin Studio Panel"
                aria-label="Open Admin Panel"
              >
                <SlidersHorizontal size={17} />
              </button>
            )}

            {/* User Chip */}
            {user ? (
              <div className="user-profile-chip" onClick={() => handleNavClick('login')}>
                <User size={15} className="shrink-0" />
                <span className="max-w-[76px] sm:max-w-[140px] truncate">{user.name}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    logout();
                  }}
                  className="ml-1 text-slate-400 hover:text-red-400"
                  title="Logout"
                >
                  <LogOut size={14} />
                </button>
              </div>
            ) : (
              <button
                className="user-profile-chip"
                onClick={() => handleNavClick('login')}
              >
                <User size={15} />
                <span>Login</span>
              </button>
            )}

            {/* Mobile Hamburger */}
            <button 
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="p-4 bg-slate-900 border-t border-slate-800">
            <div className="flex items-center gap-2 bg-slate-800/80 rounded-lg px-3 py-2 mb-3">
              <Search size={16} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'products') setActiveTab('products');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setMobileMenuOpen(false);
                    if (activeTab !== 'products') setActiveTab('products');
                    setTimeout(() => {
                      document.getElementById('products-catalog')?.scrollIntoView({ behavior: 'smooth' });
                    }, 80);
                  }
                }}
                className="bg-transparent text-white text-sm outline-none w-full"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <button 
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-left transition-colors ${activeTab === 'home' ? 'bg-red-600 text-white' : 'text-slate-200 hover:bg-slate-800'}`}
                onClick={() => handleNavClick('home')}
              >
                <Home size={18} /> Store (Hero & Rail)
              </button>
              <button 
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-left transition-colors ${activeTab === 'products' ? 'bg-red-600 text-white' : 'text-slate-200 hover:bg-slate-800'}`}
                onClick={() => handleNavClick('products')}
              >
                <ShoppingBag size={18} /> Products & Footwear
              </button>
              <button 
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-left transition-colors ${activeTab === 'about' ? 'bg-red-600 text-white' : 'text-slate-200 hover:bg-slate-800'}`}
                onClick={() => handleNavClick('about')}
              >
                <Info size={18} /> About Us
              </button>
              <button 
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-left transition-colors ${activeTab === 'offers' ? 'bg-red-600 text-white' : 'text-slate-200 hover:bg-slate-800'}`}
                onClick={() => handleNavClick('offers')}
              >
                <Tag size={18} /> Trending Offers
              </button>
              <button 
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-left transition-colors ${(activeTab === 'showcase' || activeTab === 'collections') ? 'bg-red-600 text-white' : 'text-slate-200 hover:bg-slate-800'}`}
                onClick={() => handleNavClick('collections')}
              >
                <Sparkles size={18} /> Collections & Lookbook
              </button>
              <button 
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-left transition-colors ${activeTab === 'contact' ? 'bg-red-600 text-white' : 'text-slate-200 hover:bg-slate-800'}`}
                onClick={() => handleNavClick('contact')}
              >
                <Mail size={18} /> Contact Us
              </button>
              <button 
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-left transition-colors ${activeTab === 'login' ? 'bg-red-600 text-white' : 'text-slate-200 hover:bg-slate-800'}`}
                onClick={() => handleNavClick('login')}
              >
                <User size={18} /> {user ? `My Account (${user.name})` : 'Login / Register'}
              </button>
              {isAdmin && (
                <button 
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-left transition-colors ${activeTab === 'admin' ? 'bg-red-600 text-white' : 'text-slate-200 hover:bg-slate-800'}`}
                  onClick={() => handleNavClick('admin')}
                >
                  <SlidersHorizontal size={18} /> Admin Studio Panel
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
