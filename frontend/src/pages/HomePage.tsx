import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { mockProducts, CATEGORIES } from '../data/mockProducts';
import { ProductGrid } from '../components/products/ProductGrid';
import { Sparkles, ArrowUpDown } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryFromUrl = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>(queryFromUrl);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  // Update query state if URL parameter changes
  React.useEffect(() => {
    if (queryFromUrl !== searchQuery) {
      setSearchQuery(queryFromUrl);
    }
  }, [queryFromUrl]);

  // Filter and Sort logic
  const filteredProducts = useMemo(() => {
    let result = [...mockProducts];

    // Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleReset = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSearchParams({});
  };

  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero-wrapper" aria-label="Hero Promotion">
        <div className="hero-banner">
          <div className="hero-text-col">
            <div className="hero-pill">
              <Sparkles size={14} />
              <span>Engineered Workstation Gear</span>
            </div>
            <h1 className="hero-title">
              Precision Hardware for{' '}
              <span className="brand-gradient">Developers & Engineers</span>
            </h1>
            <p className="hero-desc">
              Custom mechanical keyboards, studio-grade audio monitors, and ergonomic workstation essentials.
              Curated for long coding sessions and deep focus.
            </p>
            <div className="hero-metrics">
              <div className="metric-item">
                <span className="metric-value">12</span>
                <span className="metric-label">Curated Products</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">4.8★</span>
                <span className="metric-label">Average Rating</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">₹0</span>
                <span className="metric-label">Simulated Cost</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">100%</span>
                <span className="metric-label">QA Test Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills Navigation */}
      <nav className="filter-bar" aria-label="Product Categories">
        {CATEGORIES.map(category => (
          <button
            key={category}
            type="button"
            className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
            data-testid={`category-pill-${category.toLowerCase()}`}
          >
            {category}
          </button>
        ))}
      </nav>

      {/* Catalogue Header / Filter Controls */}
      <div className="catalogue-header">
        <div>
          <h2 className="section-heading" data-testid="catalogue-heading">
            <span>Catalogue Collection</span>
            <span style={{ fontSize: '13px', color: 'var(--text-dim)', fontWeight: 500 }}>
              (Showing {filteredProducts.length} items)
            </span>
          </h2>
          {searchQuery && (
            <p style={{ fontSize: '13px', color: 'var(--accent)', marginTop: '4px' }}>
              Results for: &ldquo;{searchQuery}&rdquo;
            </p>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <label htmlFor="sort-dropdown" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-muted)' }}>
            <ArrowUpDown size={14} />
            <span>Sort by:</span>
          </label>
          <select
            id="sort-dropdown"
            className="sort-select"
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            data-testid="sort-select"
          >
            <option value="featured">Featured First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <ProductGrid products={filteredProducts} onResetFilter={handleReset} />
    </div>
  );
};
