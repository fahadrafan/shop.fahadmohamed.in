import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, ShieldCheck, Tag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CartItemRow } from '../components/cart/CartItemRow';
import { Button } from '../components/common/Button';

export const CartPage: React.FC = () => {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'FAHA10') {
      setDiscountPercent(10);
      setPromoMessage({ text: 'Promo code FAHA10 applied! 10% discount.', isError: false });
    } else {
      setDiscountPercent(0);
      setPromoMessage({ text: 'Invalid promo code. Try "FAHA10".', isError: true });
    }
  };

  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const finalSubtotal = subtotal - discountAmount;
  const finalTax = Math.round(finalSubtotal * 0.05);
  const finalTotal = finalSubtotal + finalTax;

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div
          style={{
            maxWidth: '500px',
            margin: '0 auto',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: '20px',
            padding: '48px 32px'
          }}
        >
          <ShoppingBag size={56} color="var(--accent)" style={{ margin: '0 auto 16px', opacity: 0.8 }} />
          <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '12px' }} data-testid="cart-empty-title">
            Your Cart is Empty
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '28px', fontSize: '14.5px' }}>
            Looks like you haven't added any workstation gear yet. Browse our curated developer catalogue and upgrade your desk setup!
          </p>
          <Button variant="primary" onClick={() => navigate('/')} data-testid="empty-cart-shop-btn">
            Explore Hardware Collection
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      {/* Breadcrumb / Back */}
      <div style={{ margin: '24px 0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link
          to="/"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '13.5px' }}
        >
          <ArrowLeft size={16} /> Continue Shopping
        </Link>
        <button
          type="button"
          onClick={clearCart}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--danger)', fontSize: '13px', cursor: 'pointer' }}
          data-testid="clear-cart-button"
        >
          <Trash2 size={14} /> Clear entire cart
        </button>
      </div>

      <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '24px' }}>
        Shopping Cart <span style={{ fontSize: '16px', color: 'var(--text-dim)', fontWeight: 500 }}>({cart.length} items)</span>
      </h1>

      {/* Two Column Layout: Cart Items & Order Summary */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '32px',
          alignItems: 'start'
        }}
      >
        {/* Left Column: Cart Items List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {cart.map(item => (
            <CartItemRow key={item.product.id} item={item} />
          ))}
        </div>

        {/* Right Column: Order Summary Card */}
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '28px',
            boxShadow: 'var(--shadow-md)',
            position: 'sticky',
            top: '90px'
          }}
        >
          <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
            Order Summary
          </h2>

          {/* Promo Code Form */}
          <form onSubmit={handleApplyPromo} style={{ marginBottom: '20px' }}>
            <label htmlFor="promo-input" style={{ fontSize: '12.5px', color: 'var(--text-dim)', display: 'block', marginBottom: '6px', fontWeight: 600 }}>
              Have a test coupon code?
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                id="promo-input"
                type="text"
                placeholder="Try FAHA10"
                value={promoCode}
                onChange={e => setPromoCode(e.target.value)}
                style={{
                  flex: 1,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '13px',
                  textTransform: 'uppercase'
                }}
                data-testid="promo-code-input"
              />
              <Button type="submit" variant="secondary" size="sm" data-testid="apply-promo-btn">
                <Tag size={13} /> Apply
              </Button>
            </div>
            {promoMessage && (
              <span
                style={{
                  display: 'block',
                  fontSize: '12px',
                  marginTop: '6px',
                  color: promoMessage.isError ? 'var(--danger)' : 'var(--success)'
                }}
              >
                {promoMessage.text}
              </span>
            )}
          </form>

          {/* Calculations */}
          <div className="summary-breakdown">
            <div className="breakdown-row">
              <span>Items Subtotal</span>
              <span data-testid="cart-page-subtotal">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>

            {discountPercent > 0 && (
              <div className="breakdown-row" style={{ color: 'var(--success)' }}>
                <span>Discount (10%)</span>
                <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div className="breakdown-row">
              <span>Standard Delivery</span>
              <span style={{ color: 'var(--success)', fontWeight: 600 }}>FREE</span>
            </div>

            <div className="breakdown-row">
              <span>Estimated Mock GST (5%)</span>
              <span data-testid="cart-page-tax">₹{finalTax.toLocaleString('en-IN')}</span>
            </div>

            <div className="breakdown-row total-row">
              <span>Total Amount</span>
              <span data-testid="cart-page-total" style={{ color: 'var(--accent)' }}>
                ₹{finalTotal.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div style={{ background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.2)', padding: '10px 14px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', fontSize: '12px', color: '#bae6fd' }}>
            <ShieldCheck size={16} />
            <span>Simulated checkout. No real payment required.</span>
          </div>

          <Button
            variant="primary"
            onClick={() => navigate('/checkout')}
            data-testid="proceed-to-checkout-button"
            style={{ width: '100%', padding: '13px' }}
          >
            <span>Proceed to Checkout</span>
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};
