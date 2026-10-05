import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

interface NavbarProps {
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ searchQuery = '', onSearchChange }) => {
  const { totalItems, toggleCart } = useCart();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchChange) {
      onSearchChange(localSearch);
    } else {
      navigate(`/?q=${encodeURIComponent(localSearch)}`);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalSearch(val);
    if (onSearchChange) {
      onSearchChange(val);
    }
  };

  return (
    <>
      {/* Top Learning / Mock Disclaimer Banner */}
      <div className="disclaimer-banner">
        <span className="badge-phase">Phase 01 UI Shell</span>
        <span>Faha Shop Mock E-Commerce • Simulated Checkout & Testing Environment</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11.5px', color: '#7dd3fc' }}>
          <ShieldCheck size={14} /> Zero Real Money
        </span>
      </div>

      <header className="site-header">
        <nav className="navbar" aria-label="Main Navigation">
          {/* Brand Logo */}
          <Link to="/" className="brand-logo" title="Faha Shop Storefront">
            <span style={{ color: 'var(--accent)', fontSize: '20px' }}>✦</span>
            <span>
              FAHA <span className="brand-gradient">SHOP</span>
            </span>
            <span className="brand-domain">shop.fahadmohamed.in</span>
          </Link>

          {/* Search Input Shell */}
          <form className="search-container" onSubmit={handleSearchSubmit}>
            <div className="search-icon">
              <Search size={16} />
            </div>
            <input
              type="search"
              className="search-input"
              placeholder="Search mechanical keyboards, audio, monitors..."
              value={onSearchChange ? searchQuery : localSearch}
              onChange={handleInputChange}
              aria-label="Search products"
              data-testid="search-input"
            />
          </form>

          {/* Nav Actions (Auth & Cart) */}
          <div className="nav-actions">
            <Link
              to="/login"
              className="btn-nav"
              data-testid="nav-login-link"
              title="Sign into mock account"
            >
              <User size={16} />
              <span style={{ display: 'none', minWidth: '40px' }} className="nav-auth-text">
                Account
              </span>
              <span>Login</span>
            </Link>

            {/* Cart Trigger Button */}
            <button
              type="button"
              className="btn-nav"
              onClick={toggleCart}
              aria-label={`View cart with ${totalItems} items`}
              data-testid="cart-badge-trigger"
              style={{ position: 'relative' }}
            >
              <ShoppingBag size={17} />
              <span>Cart</span>
              <span className="cart-counter-badge" data-testid="cart-count">
                {totalItems}
              </span>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
};
