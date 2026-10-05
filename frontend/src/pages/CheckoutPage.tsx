import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, CreditCard, Smartphone, Banknote, PackageCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { ShippingAddress, OrderConfirmation } from '../types';

export const CheckoutPage: React.FC = () => {
  const { cart, subtotal, tax, total, clearCart } = useCart();
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState<ShippingAddress>({
    fullName: '',
    email: '',
    phone: '',
    addressLine: '',
    city: '',
    state: '',
    postalCode: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ShippingAddress, string>>>({});
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(null);

  // Quick fill QA demo button
  const handleQuickFill = () => {
    setFormData({
      fullName: 'Fahad QA Tester',
      email: 'fahad.qa@fahadmohamed.in',
      phone: '9876543210',
      addressLine: '42 Silicon Avenue, Tech Quarter',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560001'
    });
    setErrors({});
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ShippingAddress, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Phone number must be at least 10 digits';
    }
    if (!formData.addressLine.trim()) {
      newErrors.addressLine = 'Street address is required';
    }
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }
    if (!formData.postalCode.trim()) {
      newErrors.postalCode = 'PIN Code is required';
    } else if (!/^\d{6}$/.test(formData.postalCode.trim())) {
      newErrors.postalCode = 'PIN Code must be 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof ShippingAddress, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsProcessing(true);

    // Simulate API network transaction (500ms delay)
    setTimeout(() => {
      const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;
      const transactionRef = `MOCK-TXN-${Math.floor(10000 + Math.random() * 90000)}`;

      const confirmation: OrderConfirmation = {
        orderNumber,
        transactionRef,
        totalAmount: total,
        items: [...cart],
        customerName: formData.fullName,
        shippingAddress: `${formData.addressLine}, ${formData.city}, ${formData.state} - ${formData.postalCode}`,
        paymentMethod: paymentMethod === 'upi' ? 'Mock UPI / QR' : paymentMethod === 'card' ? 'Mock Credit Card' : 'Cash on Delivery',
        createdAt: new Date().toLocaleString('en-IN')
      };

      setConfirmedOrder(confirmation);
      clearCart();
      setIsProcessing(false);
    }, 600);
  };

  // If order is placed successfully:
  if (confirmedOrder) {
    return (
      <div className="container" style={{ padding: '60px 24px', maxWidth: '640px' }} data-testid="order-confirmation-view">
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: '24px',
            padding: '40px 32px',
            textAlign: 'center',
            boxShadow: 'var(--shadow-lg)'
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '2px solid var(--success)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              color: 'var(--success)'
            }}
          >
            <CheckCircle2 size={36} />
          </div>

          <h1 style={{ fontSize: '26px', fontWeight: 800, marginBottom: '8px' }}>
            Simulated Order Confirmed!
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14.5px', marginBottom: '28px' }}>
            Thank you, <strong style={{ color: '#fff' }}>{confirmedOrder.customerName}</strong>! Your mock transaction has been successfully processed.
          </p>

          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '20px',
              textAlign: 'left',
              marginBottom: '28px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13.5px' }}>
              <span style={{ color: 'var(--text-dim)' }}>Order Reference:</span>
              <strong style={{ color: 'var(--accent)' }} data-testid="confirmed-order-number">
                {confirmedOrder.orderNumber}
              </strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13.5px' }}>
              <span style={{ color: 'var(--text-dim)' }}>Payment Status:</span>
              <span style={{ color: 'var(--success)', fontWeight: 700 }}>PAID (SIMULATED)</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13.5px' }}>
              <span style={{ color: 'var(--text-dim)' }}>Transaction ID:</span>
              <code style={{ background: 'var(--bg-surface)', padding: '2px 6px', borderRadius: '4px', fontSize: '12px', color: '#bae6fd' }} data-testid="confirmed-txn-ref">
                {confirmedOrder.transactionRef}
              </code>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13.5px' }}>
              <span style={{ color: 'var(--text-dim)' }}>Delivery To:</span>
              <span style={{ color: 'var(--text-main)', textAlign: 'right', maxWidth: '240px' }}>
                {confirmedOrder.shippingAddress}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '10px', marginTop: '10px', fontSize: '15px' }}>
              <strong>Total Amount:</strong>
              <strong style={{ color: '#fff' }}>₹{confirmedOrder.totalAmount.toLocaleString('en-IN')}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <Button
              variant="primary"
              onClick={() => navigate('/')}
              data-testid="return-home-btn"
            >
              Back to Storefront
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // If cart is empty, redirect prompt
  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '12px' }}>Your Cart is Empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
          Please add items to your cart before proceeding to checkout.
        </p>
        <Button variant="primary" onClick={() => navigate('/')}>
          Go to Catalogue
        </Button>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      {/* Navigation */}
      <div style={{ margin: '24px 0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link
          to="/cart"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '13.5px' }}
        >
          <ArrowLeft size={16} /> Return to Cart
        </Link>
        <button
          type="button"
          onClick={handleQuickFill}
          style={{
            background: 'rgba(56, 189, 248, 0.1)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            color: '#38bdf8',
            padding: '4px 12px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
          data-testid="qa-quick-fill-btn"
        >
          ⚡ QA Auto-Fill Details
        </button>
      </div>

      <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '24px' }}>
        Simulated Checkout
      </h1>

      <form onSubmit={handleSubmitOrder}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '36px',
            alignItems: 'start'
          }}
        >
          {/* Left Column: Delivery Form & Payment Method */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {/* Step 1: Shipping Address */}
            <div
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                padding: '28px'
              }}
            >
              <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ background: 'var(--primary)', color: '#fff', width: '24px', height: '24px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>
                  1
                </span>
                <span>Shipping Address</span>
              </h2>

              <Input
                label="Full Name"
                id="fullName"
                placeholder="e.g. Fahad Mohamed"
                value={formData.fullName}
                onChange={e => handleInputChange('fullName', e.target.value)}
                error={errors.fullName}
                required
                data-testid="checkout-fullname-input"
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Input
                  label="Email Address"
                  id="email"
                  type="email"
                  placeholder="e.g. tester@example.com"
                  value={formData.email}
                  onChange={e => handleInputChange('email', e.target.value)}
                  error={errors.email}
                  required
                  data-testid="checkout-email-input"
                />

                <Input
                  label="Phone Number"
                  id="phone"
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={formData.phone}
                  onChange={e => handleInputChange('phone', e.target.value)}
                  error={errors.phone}
                  required
                  data-testid="checkout-phone-input"
                />
              </div>

              <Input
                label="Street Address / Building"
                id="addressLine"
                placeholder="e.g. Flat 402, Prestige Tower, Outer Ring Rd"
                value={formData.addressLine}
                onChange={e => handleInputChange('addressLine', e.target.value)}
                error={errors.addressLine}
                required
                data-testid="checkout-address-input"
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px' }}>
                <Input
                  label="City"
                  id="city"
                  placeholder="e.g. Bengaluru"
                  value={formData.city}
                  onChange={e => handleInputChange('city', e.target.value)}
                  error={errors.city}
                  required
                  data-testid="checkout-city-input"
                />

                <Input
                  label="State"
                  id="state"
                  placeholder="e.g. Karnataka"
                  value={formData.state}
                  onChange={e => handleInputChange('state', e.target.value)}
                  error={errors.state}
                  required
                  data-testid="checkout-state-input"
                />

                <Input
                  label="PIN Code"
                  id="postalCode"
                  placeholder="e.g. 560001"
                  value={formData.postalCode}
                  onChange={e => handleInputChange('postalCode', e.target.value)}
                  error={errors.postalCode}
                  required
                  data-testid="checkout-pincode-input"
                />
              </div>
            </div>

            {/* Step 2: Simulated Payment Selector */}
            <div
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                padding: '28px'
              }}
            >
              <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ background: 'var(--primary)', color: '#fff', width: '24px', height: '24px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>
                  2
                </span>
                <span>Select Simulated Payment Method</span>
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 18px',
                    background: paymentMethod === 'upi' ? 'rgba(37, 99, 235, 0.12)' : 'var(--bg-card)',
                    border: `1px solid ${paymentMethod === 'upi' ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'var(--transition)'
                  }}
                  data-testid="payment-option-upi"
                >
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                  />
                  <Smartphone size={18} color="var(--accent)" />
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block' }}>Simulated Instant UPI / QR</strong>
                    <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Instant mock authorization (Google Pay / PhonePe / Paytm)</span>
                  </div>
                </label>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 18px',
                    background: paymentMethod === 'card' ? 'rgba(37, 99, 235, 0.12)' : 'var(--bg-card)',
                    border: `1px solid ${paymentMethod === 'card' ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'var(--transition)'
                  }}
                  data-testid="payment-option-card"
                >
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                  />
                  <CreditCard size={18} color="var(--accent)" />
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block' }}>Simulated Credit / Debit Card</strong>
                    <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Mock test card sandbox</span>
                  </div>
                </label>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 18px',
                    background: paymentMethod === 'cod' ? 'rgba(37, 99, 235, 0.12)' : 'var(--bg-card)',
                    border: `1px solid ${paymentMethod === 'cod' ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'var(--transition)'
                  }}
                  data-testid="payment-option-cod"
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                  />
                  <Banknote size={18} color="var(--success)" />
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block' }}>Cash on Delivery (Simulated)</strong>
                    <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Verify upon mock arrival</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column: Order Snapshot & Authoritative Review */}
          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '28px',
              position: 'sticky',
              top: '90px',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
              Order Snapshot ({cart.length} items)
            </h2>

            {/* Item Mini Rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px', maxHeight: '240px', overflowY: 'auto' }}>
              {cart.map(item => (
                <div key={item.product.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: 'var(--text-muted)', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.product.name} <span style={{ color: 'var(--text-dim)' }}>× {item.quantity}</span>
                  </span>
                  <strong>₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</strong>
                </div>
              ))}
            </div>

            {/* Calculations Breakdown */}
            <div className="summary-breakdown">
              <div className="breakdown-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="breakdown-row">
                <span>Shipping</span>
                <span style={{ color: 'var(--success)' }}>Free</span>
              </div>
              <div className="breakdown-row">
                <span>Mock GST (5%)</span>
                <span>₹{tax.toLocaleString('en-IN')}</span>
              </div>
              <div className="breakdown-row total-row">
                <span>Authoritative Total</span>
                <span style={{ color: 'var(--accent)' }} data-testid="checkout-total-amount">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.3)', borderRadius: '8px', padding: '10px', fontSize: '12px', color: '#fbbf24', marginBottom: '20px' }}>
              ⚠️ Zero-cost mock store. No real transactions or credit card charges will be made.
            </div>

            <Button
              type="submit"
              variant="primary"
              isLoading={isProcessing}
              data-testid="place-order-button"
              style={{ width: '100%', padding: '13px' }}
            >
              <PackageCheck size={16} />
              <span>Place Mock Order (Authorize)</span>
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};
