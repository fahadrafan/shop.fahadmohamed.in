import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, CheckCircle, Shield, Truck, RotateCcw, Plus, Minus, ShoppingBag } from 'lucide-react';
import { mockProducts } from '../data/mockProducts';
import { useCart } from '../context/CartContext';
import { Button } from '../components/common/Button';
import { ProductCard } from '../components/products/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const product = mockProducts.find(p => p.id === id);

  if (!product) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '12px' }}>Product Not Found</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
          The product ID &ldquo;{id}&rdquo; does not exist in our current catalogue.
        </p>
        <Button variant="primary" onClick={() => navigate('/')}>
          Return to Storefront
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const relatedProducts = mockProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const formattedPrice = `₹${product.price.toLocaleString('en-IN')}`;
  const formattedOriginalPrice = product.originalPrice
    ? `₹${product.originalPrice.toLocaleString('en-IN')}`
    : null;

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" style={{ margin: '24px 0 20px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-dim)' }}>
        <Link to="/" style={{ color: 'var(--text-muted)' }}>Storefront</Link>
        <span>/</span>
        <span style={{ color: 'var(--text-muted)' }}>{product.category}</span>
        <span>/</span>
        <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{product.name}</span>
      </nav>

      {/* Back Button */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="btn-outline"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 12px',
          borderRadius: 'var(--radius-sm)',
          fontSize: '12.5px',
          marginBottom: '24px'
        }}
      >
        <ArrowLeft size={14} /> Back
      </button>

      {/* Product Detail Main Section */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          borderRadius: '20px',
          padding: '36px',
          marginBottom: '48px'
        }}
      >
        {/* Product Visual / Image Container */}
        <div>
          <div
            style={{
              width: '100%',
              borderRadius: '16px',
              overflow: 'hidden',
              background: '#0f131e',
              border: '1px solid var(--border)',
              position: 'relative'
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', maxHeight: '460px', objectFit: 'cover', display: 'block' }}
              data-testid="product-detail-image"
            />
            <span className="category-tag" style={{ top: '16px', left: '16px' }}>
              {product.category}
            </span>
          </div>

          {/* Value Badges */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              marginTop: '20px'
            }}
          >
            <div style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '10px', textAlign: 'center', border: '1px solid var(--border)' }}>
              <Truck size={18} color="var(--accent)" style={{ margin: '0 auto 6px' }} />
              <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-main)' }}>Free Shipping</div>
              <div style={{ fontSize: '10px', color: 'var(--text-dim)' }}>Across India</div>
            </div>
            <div style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '10px', textAlign: 'center', border: '1px solid var(--border)' }}>
              <Shield size={18} color="var(--success)" style={{ margin: '0 auto 6px' }} />
              <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-main)' }}>2 Yr Warranty</div>
              <div style={{ fontSize: '10px', color: 'var(--text-dim)' }}>Full replacement</div>
            </div>
            <div style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '10px', textAlign: 'center', border: '1px solid var(--border)' }}>
              <RotateCcw size={18} color="var(--warning)" style={{ margin: '0 auto 6px' }} />
              <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-main)' }}>30 Days Return</div>
              <div style={{ fontSize: '10px', color: 'var(--text-dim)' }}>No questions asked</div>
            </div>
          </div>
        </div>

        {/* Product Information & Purchase Column */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span
              style={{
                background: 'rgba(16, 185, 129, 0.15)',
                color: '#34d399',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                padding: '3px 10px',
                borderRadius: 'var(--radius-full)',
                fontSize: '12px',
                fontWeight: 700
              }}
              data-testid="product-stock-status"
            >
              In Stock ({product.stock} units available)
            </span>
          </div>

          <h1
            style={{ fontSize: '28px', fontWeight: 800, lineHeight: 1.25, marginBottom: '12px' }}
            data-testid="product-detail-title"
          >
            {product.name}
          </h1>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--warning)', fontWeight: 700 }}>
              <Star size={16} fill="currentColor" />
              <span>{product.rating}</span>
            </div>
            <span style={{ color: 'var(--text-dim)', fontSize: '13px' }}>
              • {product.reviewsCount} customer reviews
            </span>
          </div>

          {/* Pricing */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              padding: '16px 20px',
              borderRadius: '12px',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'baseline',
              gap: '12px'
            }}
          >
            <span style={{ fontSize: '32px', fontWeight: 800, color: '#fff' }} data-testid="product-detail-price">
              {formattedPrice}
            </span>
            {formattedOriginalPrice && (
              <span style={{ fontSize: '16px', color: 'var(--text-dim)', textDecoration: 'line-through' }}>
                {formattedOriginalPrice}
              </span>
            )}
            <span style={{ fontSize: '12px', color: 'var(--accent)', marginLeft: 'auto', fontWeight: 600 }}>
              Inclusive of all simulated taxes
            </span>
          </div>

          {/* Description */}
          <p style={{ color: 'var(--text-muted)', fontSize: '14.5px', lineHeight: 1.7, marginBottom: '24px' }}>
            {product.desc}
          </p>

          {/* Feature List */}
          <div style={{ marginBottom: '28px' }}>
            <h4 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-dim)', marginBottom: '12px' }}>
              Key Technical Specifications
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {product.features.map((feat, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', color: 'var(--text-main)' }}>
                  <CheckCircle size={15} color="var(--accent)" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity Controls & Action Buttons */}
          <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <span style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--text-muted)' }}>Quantity:</span>
              <div className="stepper-container" style={{ margin: 0 }}>
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  data-testid="detail-qty-decrease"
                >
                  <Minus size={14} />
                </button>
                <span className="stepper-count" style={{ minWidth: '32px' }} data-testid="detail-qty-value">
                  {quantity}
                </span>
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                  aria-label="Increase quantity"
                  data-testid="detail-qty-increase"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <Button
                variant="primary"
                onClick={handleAddToCart}
                data-testid="detail-add-to-cart-btn"
                style={addedAnimation ? { background: 'var(--success)' } : undefined}
              >
                <ShoppingBag size={16} />
                <span>{addedAnimation ? 'Added to Cart!' : 'Add to Cart'}</span>
              </Button>

              <Button
                variant="secondary"
                onClick={handleBuyNow}
                data-testid="detail-buy-now-btn"
              >
                Buy Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section aria-label="Related Products">
          <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '20px' }}>
            More in {product.category}
          </h3>
          <div className="products-grid">
            {relatedProducts.map(rel => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
