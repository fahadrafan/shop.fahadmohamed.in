import React from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../../types';
import { AlertCircle } from 'lucide-react';
import { Button } from '../common/Button';

interface ProductGridProps {
  products: Product[];
  onResetFilter?: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onResetFilter }) => {
  if (products.length === 0) {
    return (
      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px dashed var(--border)',
          borderRadius: '16px',
          padding: '60px 24px',
          textAlign: 'center',
          margin: '20px 0 60px'
        }}
        data-testid="no-products-state"
      >
        <AlertCircle size={40} color="var(--text-dim)" style={{ marginBottom: '12px' }} />
        <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>
          No matching gear found
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', maxWidth: '400px', margin: '0 auto 20px' }}>
          We couldn't find any products matching your current filters or query. Try another keyword or clear filters.
        </p>
        {onResetFilter && (
          <Button variant="secondary" onClick={onResetFilter}>
            Clear Filters & View All
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="products-grid" data-testid="products-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
