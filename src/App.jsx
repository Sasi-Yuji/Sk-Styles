import React, { Suspense, lazy, useEffect } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import StorePage from './pages/StorePage';

const ProductPage = lazy(() => import('./pages/ProductPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const OffersPage = lazy(() => import('./pages/OffersPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const ComponentsShowcase = lazy(() => import('./pages/ComponentsShowcase'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const CartWidget = lazy(() => import('./components/CartWidget'));
const WishlistDrawer = lazy(() => import('./components/WishlistDrawer'));
const CheckoutModal = lazy(() => import('./components/CheckoutModal'));
const ProductQuickViewModal = lazy(() => import('./components/ProductQuickViewModal'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-8">
      <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-white border border-stone-200 shadow-sm text-xs font-bold text-stone-600">
        <span className="w-4 h-4 rounded-full border-2 border-stone-900 border-t-transparent animate-spin" />
        <span>Loading SK STYLES...</span>
      </div>
    </div>
  );
}

function MainContent() {
  const {
    activeTab,
    isCartOpen,
    isWishlistOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    quickViewProduct,
  } = useCart();

  // Always reset scroll position to top when switching pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab]);

  // Prevent double scrollbars when full-screen overlays or modals are open
  useEffect(() => {
    if (isCartOpen || isWishlistOpen || isCheckoutOpen || quickViewProduct) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isCartOpen, isWishlistOpen, isCheckoutOpen, quickViewProduct]);

  return (
    <div className="app-layout">
      <Navbar />
      <div className="main-viewport">
        <Suspense fallback={<PageLoader />}>
          {activeTab === 'home' && <StorePage />}
          {activeTab === 'products' && <ProductPage />}
          {activeTab === 'about' && <AboutPage />}
          {activeTab === 'offers' && <OffersPage />}
          {activeTab === 'login' && <LoginPage />}
          {activeTab === 'admin' && <AdminPage />}
          {(activeTab === 'showcase' || activeTab === 'collections') && <ComponentsShowcase />}
          {activeTab === 'contact' && <ContactPage />}
        </Suspense>
      </div>
      {activeTab !== 'login' && activeTab !== 'admin' && <Footer />}
      <Toast />
      <Suspense fallback={null}>
        {isWishlistOpen && <WishlistDrawer />}
        {isCartOpen && <CartWidget />}
        {quickViewProduct && <ProductQuickViewModal />}
        {isCheckoutOpen && <CheckoutModal onClose={() => setIsCheckoutOpen(false)} />}
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MainContent />
    </CartProvider>
  );
}
