import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, CheckCircle2 } from 'lucide-react';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleQuickFill = () => {
    setEmail('fahad.qa@fahadmohamed.in');
    setPassword('MockSecret@2026');
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please provide a valid email format';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      // Simulate authentication API latency
      setTimeout(() => {
        setIsLoading(false);
        setIsSuccess(true);
        setTimeout(() => {
          navigate('/');
        }, 1200);
      }, 500);
    }
  };

  return (
    <div className="container" style={{ padding: '60px 24px', maxWidth: '480px' }}>
      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          borderRadius: '20px',
          padding: '36px 32px',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: 'var(--primary-light)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '12px',
              color: 'var(--accent)'
            }}
          >
            <LogIn size={24} />
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '6px' }}>
            Account Login
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '13.5px' }}>
            Phase 1 UI Shell • Authentication Client Mock
          </p>
        </div>

        {/* QA Quick Fill Banner */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            padding: '12px 16px',
            borderRadius: '12px',
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-main)' }}>
              QA Automation Helper
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>
              Fill standard test credentials
            </div>
          </div>
          <button
            type="button"
            onClick={handleQuickFill}
            style={{
              background: 'rgba(56, 189, 248, 0.15)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              color: '#38bdf8',
              fontSize: '11px',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 'var(--radius-sm)'
            }}
            data-testid="login-quickfill-btn"
          >
            Auto-Fill
          </button>
        </div>

        {isSuccess ? (
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '12px',
              padding: '20px',
              textAlign: 'center',
              color: 'var(--success)'
            }}
            data-testid="login-success-state"
          >
            <CheckCircle2 size={32} style={{ margin: '0 auto 8px' }} />
            <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>
              Authenticated Successfully!
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Redirecting to storefront...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <Input
              label="Email Address"
              id="email"
              type="email"
              placeholder="e.g. fahad@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              error={errors.email}
              required
              data-testid="login-email-input"
            />

            <Input
              label="Password"
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              error={errors.password}
              required
              data-testid="login-password-input"
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', fontSize: '12.5px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <input type="checkbox" defaultChecked />
                <span>Remember me</span>
              </label>
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Password reset will be available in Phase 04 Authentication!'); }} style={{ color: 'var(--accent)' }}>
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              isLoading={isLoading}
              data-testid="login-submit-button"
              style={{ width: '100%', padding: '12px' }}
            >
              Sign In
            </Button>
          </form>
        )}

        <div style={{ borderTop: '1px solid var(--border)', marginTop: '24px', paddingTop: '20px', textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>
            Create one here
          </Link>
        </div>
      </div>
    </div>
  );
};
