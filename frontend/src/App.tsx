import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';

const ToastNotification: React.FC = () => {
  const { toastMessage } = useCart();

  return (
    <div
      className={`toast-notice ${toastMessage ? 'visible' : ''}`}
      role="status"
      aria-live="polite"
      data-testid="toast-notification"
    >
      <CheckCircle2 size={16} color="var(--accent)" />
      <span>{toastMessage}</span>
    </div>
  );
};

export function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* Global Sticky Navigation */}
          <Navbar />

          {/* Global Slide-Over Cart Drawer */}
          <CartDrawer />

          {/* Toast Notification element */}
          <ToastNotification />

          {/* Main Content Router View */}
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Global Footer */}
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
export default App;
