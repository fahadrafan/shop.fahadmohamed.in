import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, CheckCircle2 } from 'lucide-react';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleQuickFill = () => {
    setFullName('Fahad Mohamed');
    setEmail('fahad.newuser@fahadmohamed.in');
    setPassword('DeveloperSecret!2026');
    setConfirmPassword('DeveloperSecret!2026');
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    }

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

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setIsSuccess(true);
        setTimeout(() => {
          navigate('/login');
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
            <UserPlus size={24} />
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '6px' }}>
            Create Account
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '13.5px' }}>
            Phase 1 UI Shell • Registration Form Validation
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
              QA Registration Helper
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>
              Fill sample mock candidate data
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
            data-testid="register-quickfill-btn"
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
            data-testid="register-success-state"
          >
            <CheckCircle2 size={32} style={{ margin: '0 auto 8px' }} />
            <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>
              Registration Successful!
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Redirecting to login...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <Input
              label="Full Name"
              id="fullName"
              placeholder="e.g. Fahad Mohamed"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              error={errors.fullName}
              required
              data-testid="register-fullname-input"
            />

            <Input
              label="Email Address"
              id="email"
              type="email"
              placeholder="e.g. fahad@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              error={errors.email}
              required
              data-testid="register-email-input"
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
              data-testid="register-password-input"
            />

            <Input
              label="Confirm Password"
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              error={errors.confirmPassword}
              required
              data-testid="register-confirm-password-input"
            />

            <Button
              type="submit"
              variant="primary"
              isLoading={isLoading}
              data-testid="register-submit-button"
              style={{ width: '100%', padding: '12px', marginTop: '8px' }}
            >
              Create Mock Account
            </Button>
          </form>
        )}

        <div style={{ borderTop: '1px solid var(--border)', marginTop: '24px', paddingTop: '20px', textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>
            Sign in here
          </Link>
        </div>
      </div>
    </div>
  );
};
