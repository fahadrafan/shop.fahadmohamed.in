import { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, RefreshCw, Server, Globe, ArrowRight, Database } from 'lucide-react';

interface BackendHealth {
  status: string;
  message: string;
  uptimeSeconds: number;
  timestamp: string;
  environment: string;
}

export function App() {
  const [health, setHealth] = useState<BackendHealth | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

  const checkBackendHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${apiBaseUrl}/health`);
      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
      }
      const data: BackendHealth = await response.json();
      setHealth(data);
    } catch (err: any) {
      setError(err.message || 'Failed to connect to backend');
      setHealth(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkBackendHealth();
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Disclaimer Banner */}
      <div style={{
        background: 'linear-gradient(90deg, #0f172a, #1e3a8a, #0f172a)',
        borderBottom: '1px solid rgba(59, 130, 246, 0.3)',
        padding: '8px 16px',
        textAlign: 'center',
        fontSize: '13px',
        color: '#bae6fd',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px'
      }}>
        <span style={{
          background: 'rgba(245, 158, 11, 0.2)',
          color: '#fbbf24',
          border: '1px solid rgba(245, 158, 11, 0.4)',
          padding: '2px 8px',
          borderRadius: '9999px',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.5px'
        }}>
          PHASE 0 READY
        </span>
        <span>Faha Shop Mock E-Commerce Platform • Zero Real Money • Development Foundation</span>
      </div>

      {/* Header */}
      <header style={{
        background: 'rgba(20, 24, 36, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        padding: '16px 24px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '22px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--accent)' }}>✦</span>
            <span>FAHA <span style={{
              background: 'linear-gradient(135deg, #38bdf8, #2563eb)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>SHOP</span></span>
            <span style={{ fontSize: '12px', background: 'var(--bg-card)', padding: '3px 8px', borderRadius: '6px', color: 'var(--text-dim)', border: '1px solid var(--border)' }}>
              shop.fahadmohamed.in
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Node v20 LTS • React 18 • Express</span>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '13px'
            }}>
              FM
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 24px', flex: 1, width: '100%' }}>
        
        {/* Hero Section */}
        <div style={{
          background: 'linear-gradient(135deg, #172554 0%, #0f172a 100%)',
          border: '1px solid rgba(37, 99, 235, 0.3)',
          borderRadius: '20px',
          padding: '40px 36px',
          marginBottom: '32px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <span style={{
            background: 'rgba(56, 189, 248, 0.15)',
            color: '#38bdf8',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            padding: '4px 12px',
            borderRadius: '9999px',
            fontSize: '12px',
            fontWeight: 700,
            display: 'inline-block',
            marginBottom: '16px'
          }}>
            ⚡ Monorepo Initialized & Configured
          </span>
          <h1 style={{ fontSize: '36px', fontWeight: 800, lineHeight: 1.2, marginBottom: '12px' }}>
            Full-Stack Project Foundation <span style={{
              background: 'linear-gradient(135deg, #7dd3fc, #3b82f6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>is Live!</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '16px', maxWidth: '640px', lineHeight: 1.6 }}>
            Frontend (Vite + React) and Backend (Express + TypeScript) are scaffolded with isolated environments, strict type safety, clean Git tracking, and live cross-origin communication.
          </p>
        </div>

        {/* Live Backend Connectivity Card */}
        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '32px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Server size={20} color="var(--accent)" />
              <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Live Full-Stack Connectivity Test</h2>
            </div>
            <button
              onClick={checkBackendHealth}
              disabled={loading}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                color: 'var(--text-main)',
                padding: '8px 14px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              <RefreshCw size={14} className={loading ? 'spin' : ''} />
              {loading ? 'Pinging...' : 'Ping Again'}
            </button>
          </div>

          {health ? (
            <div style={{
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '12px',
              padding: '16px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px'
            }}>
              <CheckCircle2 size={24} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: '#34d399', fontSize: '15px', marginBottom: '4px' }}>
                  ✓ Successfully connected to Express API Server!
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px', marginTop: '10px' }}>
                  <div><b>API URL:</b> <code>{apiBaseUrl}/health</code></div>
                  <div><b>Status:</b> <span style={{ color: '#34d399' }}>{health.status}</span></div>
                  <div><b>Uptime:</b> {health.uptimeSeconds} seconds</div>
                  <div><b>Server Time:</b> {new Date(health.timestamp).toLocaleTimeString()}</div>
                </div>
              </div>
            </div>
          ) : (
            <div style={{
              background: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: '12px',
              padding: '16px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px'
            }}>
              <AlertCircle size={24} color="#f59e0b" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <div style={{ fontWeight: 700, color: '#fbbf24', fontSize: '15px', marginBottom: '4px' }}>
                  Backend Server Offline or Connecting...
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {error ? `Connection notice: ${error}. ` : 'Checking connection... '}
                  Run <code>npm run dev</code> inside <code>backend/</code> to start the Express server on port 5000.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* System Architecture Overview Grid */}
        <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>Configured System Layers</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '36px' }}>
          
          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', marginBottom: '12px' }}>
              <Globe size={20} />
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)' }}>Frontend App</h4>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
              React 18 + Vite + TypeScript. Running on port 5173 with sub-second Hot Module Replacement (HMR).
            </p>
            <span style={{ fontSize: '11px', background: 'var(--bg-card)', padding: '3px 8px', borderRadius: '4px', color: 'var(--accent)' }}>
              Target: shop.fahadmohamed.in
            </span>
          </div>

          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#60a5fa', marginBottom: '12px' }}>
              <Server size={20} />
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)' }}>Backend API</h4>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
              Node.js + Express + TypeScript (`tsx watch`). REST endpoints with CORS & JSON body parsing.
            </p>
            <span style={{ fontSize: '11px', background: 'var(--bg-card)', padding: '3px 8px', borderRadius: '4px', color: '#60a5fa' }}>
              Target: api.fahadmohamed.in
            </span>
          </div>

          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', marginBottom: '12px' }}>
              <Database size={20} />
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)' }}>PostgreSQL & ORM</h4>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
              Prisma ORM schema prepared for Phase 3. Structured relational models for users, products, cart, and orders.
            </p>
            <span style={{ fontSize: '11px', background: 'var(--bg-card)', padding: '3px 8px', borderRadius: '4px', color: '#34d399' }}>
              Target: Supabase PostgreSQL
            </span>
          </div>

        </div>

        {/* Next Step Callout */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--primary-light)',
          borderRadius: '16px',
          padding: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>
              Up Next: Phase 1
            </div>
            <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-main)' }}>
              Frontend UI Shell (Product Catalogue, Cart Drawer & Checkout)
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Building the complete visual experience with semantic React components, Playwright locators, and the electric blue design system.
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => window.open('/docs/prototype/index.html', '_blank')}
              style={{
                background: 'var(--primary)',
                color: '#fff',
                border: 'none',
                padding: '10px 18px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              Open Prototype <ArrowRight size={14} />
            </button>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '20px 24px',
        textAlign: 'center',
        fontSize: '13px',
        color: 'var(--text-dim)',
        marginTop: 'auto'
      }}>
        Faha Shop • Designed for Fahad Mohamed's Portfolio & Full-Stack Learning Journey
      </footer>
    </div>
  );
}
