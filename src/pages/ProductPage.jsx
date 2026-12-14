import React, { useState, useMemo, useRef } from 'react';
import { useCart } from '../context/CartContext';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import { DishOrbitCarousel } from '@/components/ui/dish-orbit-carousel';
import { SK_ORBIT_ITEMS } from '@/components/ui/dish-orbit-carousel-demo';
import { 
  SlidersHorizontal, 
  PackageSearch, 
  X, 
  ShoppingBag
} from 'lucide-react';

export default function ProductPage() {
  const { 
    products,
    selectedCategory, 
    setSelectedCategory, 
    searchQuery, 
    setSearchQuery, 
    setIsCartOpen,
    addToCart,
    showToast
  } = useCart();

  const [sortBy, setSortBy] = useState('featured');
  const catalogRef = useRef(null);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Filter & sort logic across combined shoes & dress/apparel products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category match
        if (selectedCategory === 'all') return true;
        if (selectedCategory === 'new') return p.isNew;
        return p.category.toLowerCase() === selectedCategory.toLowerCase();
      })
      .filter((p) => {
        // Search query match
        if (!searchQuery.trim()) return true;
        const query = searchQuery.toLowerCase().trim();
        return (
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          (p.description && p.description.toLowerCase().includes(query))
        );
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        return 0; // featured
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="product-page-root min-h-screen bg-stone-50/50 dark:bg-stone-950">
      {/* =========================================================================
         1. ORBIT LOOKBOOK HERO (PRODUCT STORE)
         ========================================================================= */}
      <section className="border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-slate-900">
        <DishOrbitCarousel
          dishes={SK_ORBIT_ITEMS}
          height="clamp(570px, 78svh, 660px)"
          tabLabels={{ overview: 'Overview', ingredients: 'Specs' }}
          actionLabels={{ play: 'View in Catalog', order: 'Add to Bag' }}
          onPlay={(item) => {
            setSelectedCategory(item.category || 'all');
            scrollToCatalog();
          }}
          onOrder={(item) => {
            const matched = products.find((p) => p.id === item.productId);
            const payload = matched ?? {
              id: item.productId ?? 99,
              name: `${item.title} ${item.subtitle}`,
              price: item.price ?? 1999,
              image: item.image,
              category: item.category ?? 'Shoes',
            };
            addToCart(payload, item.size || 'M');
            showToast(`Added "${payload.name}" to your bag!`, 'success');
          }}
          onSearch={(item) => {
            setSelectedCategory(item.category || 'all');
            scrollToCatalog();
          }}
          onMenu={() => {
            setSelectedCategory('all');
            scrollToCatalog();
          }}
        />
      </section>

      {/* =========================================================================
         2. MAIN STORE CATALOG: SINGLE CATEGORY FILTER SIDEBAR + MIXED PRODUCTS
         ========================================================================= */}
      <div id="products-catalog" ref={catalogRef} className="store-container">
        {/* Category Sidebar (Single Clean Filter UI) */}
        <Sidebar />

        {/* Main Products Area */}
        <main className="store-main">
          {/* Toolbar & Controls */}
          <div className="store-toolbar">
            <div className="toolbar-info">
              <h2>
                {selectedCategory === 'all'
                  ? 'All Products (Shoes & Apparel)'
                  : selectedCategory === 'new'
                  ? 'New Arrivals'
                  : `${selectedCategory} Collection`}
              </h2>
              <span className="product-count">
                Showing {filteredProducts.length} of {products.length} products
              </span>
            </div>

            <div className="toolbar-actions">
              {searchQuery && (
                <div className="active-filter-pill">
                  <span>Search: "{searchQuery}"</span>
                  <button onClick={() => setSearchQuery('')}>
                    <X size={13} />
                  </button>
                </div>
              )}

              <div className="sort-dropdown">
                <SlidersHorizontal size={15} />
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

              {/* View Shopping Bag Button */}
              <button 
                type="button" 
                className="view-bag-btn"
                onClick={() => setIsCartOpen(true)}
                title="View Shopping Bag"
              >
                <ShoppingBag size={16} />
                <span>Bag</span>
              </button>
            </div>
          </div>

          {/* Combined Products Grid (Shoes + Apparel Mixed Together) */}
          {filteredProducts.length === 0 ? (
            <div className="no-products-found">
              <PackageSearch size={48} className="no-products-icon" />
              <h3>No products found</h3>
              <p>We couldn't find anything matching your current filters or search query.</p>
              <button
                className="reset-filters-btn"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
