import React, { useEffect } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import StorePage from './pages/StorePage';
import ProductPage from './pages/ProductPage';
import AboutPage from './pages/AboutPage';
import OffersPage from './pages/OffersPage';
import LoginPage from './pages/LoginPage';
import ComponentsShowcase from './pages/ComponentsShowcase';
import CartWidget from './components/CartWidget';
import CheckoutModal from './components/CheckoutModal';

function MainContent() {
  const { activeTab, isCartOpen, isCheckoutOpen, setIsCheckoutOpen } = useCart();

  // Always reset scroll position to top when switching pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab]);

  // Prevent double scrollbars when full-screen Cart or Checkout is open
  useEffect(() => {
    if (isCartOpen || isCheckoutOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isCartOpen, isCheckoutOpen]);

  return (
    <div className="app-layout">
      <Navbar />
      <div className="main-viewport">
        {activeTab === 'home' && <StorePage />}
        {activeTab === 'products' && <ProductPage />}
        {activeTab === 'about' && <AboutPage />}
        {activeTab === 'offers' && <OffersPage />}
        {activeTab === 'login' && <LoginPage />}
        {(activeTab === 'showcase' || activeTab === 'collections') && <ComponentsShowcase />}
      </div>
      {activeTab !== 'login' && <Footer />}
      <Toast />
      {isCartOpen && <CartWidget />}
      {isCheckoutOpen && <CheckoutModal onClose={() => setIsCheckoutOpen(false)} />}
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
