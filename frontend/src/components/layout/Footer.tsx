import React from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, Code } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 700 }}>
            <Code size={16} color="var(--accent)" />
            <span>Faha Shop Engineering & Automation Playground</span>
          </div>
          <p className="footer-copy">
            A mock full-stack e-commerce project designed for mastering React, Express, PostgreSQL, REST APIs, and automated Playwright testing.
          </p>
          <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '4px' }}>
            © {new Date().getFullYear()} Fahad Mohamed. All transactions and catalogue items are simulated.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Storefront
          </Link>
          <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Shopping Cart
          </Link>
          <Link to="/checkout" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Checkout
          </Link>
          <a
            href="https://fahadmohamed.in"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            Portfolio <ExternalLink size={12} />
          </a>
          <a
            href="https://github.com/fahadrafan"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            <Github size={14} /> GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};
