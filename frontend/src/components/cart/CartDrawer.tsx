import React from 'react';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CartItemRow } from './CartItemRow';
import { Button } from '../common/Button';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, closeCart, subtotal, tax, total, totalItems } = useCart();
  const navigate = useNavigate();

  const handleProceedToCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  const handleViewFullCart = () => {
    closeCart();
    navigate('/cart');
  };

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        className={`drawer-overlay ${isCartOpen ? 'open' : ''}`}
        onClick={closeCart}
        aria-hidden="true"
        data-testid="cart-drawer-overlay"
      />

      {/* Slide-over Drawer Panel */}
      <aside
        className={`cart-drawer ${isCartOpen ? 'open' : ''}`}
        aria-label="Shopping Cart Drawer"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="drawer-header">
          <div className="drawer-title">
            <ShoppingBag size={20} color="var(--accent)" />
            <span>Your Cart</span>
            <span style={{ fontSize: '13px', color: 'var(--text-dim)', fontWeight: 500 }}>
              ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </span>
          </div>

          <button
            type="button"
            className="btn-close"
            onClick={closeCart}
            aria-label="Close cart drawer"
            data-testid="close-cart-drawer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Item Rows */}
        <div className="drawer-items">
          {cart.length === 0 ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                color: 'var(--text-dim)',
                textAlign: 'center',
                padding: '40px 20px'
              }}
              data-testid="empty-cart-message"
            >
              <ShoppingBag size={48} strokeWidth={1.5} style={{ marginBottom: '16px', opacity: 0.4 }} />
              <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '6px' }}>
                Your cart is empty
              </h4>
              <p style={{ fontSize: '13.5px', marginBottom: '20px' }}>
                Explore our developer workstation gear and add items to your cart!
              </p>
              <Button variant="secondary" size="sm" onClick={closeCart}>
                Browse Catalogue
              </Button>
            </div>
          ) : (
            cart.map(item => <CartItemRow key={item.product.id} item={item} />)
          )}
        </div>

        {/* Drawer Footer with Calculations & Checkout Action */}
        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-breakdown">
              <div className="breakdown-row">
                <span>Subtotal</span>
                <span data-testid="drawer-subtotal">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="breakdown-row">
                <span>Mock GST (5%)</span>
                <span data-testid="drawer-tax">₹{tax.toLocaleString('en-IN')}</span>
              </div>
              <div className="breakdown-row total-row">
                <span>Order Total</span>
                <span data-testid="drawer-total">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Button
                variant="primary"
                onClick={handleProceedToCheckout}
                data-testid="drawer-checkout-button"
                style={{ width: '100%', padding: '12px' }}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </Button>

              <Button
                variant="secondary"
                size="sm"
                onClick={handleViewFullCart}
                style={{ width: '100%' }}
              >
                View Cart Details
              </Button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
