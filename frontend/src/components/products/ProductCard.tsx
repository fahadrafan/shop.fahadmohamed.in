import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Plus, Check } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = React.useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const formattedPrice = `₹${product.price.toLocaleString('en-IN')}`;
  const formattedOriginalPrice = product.originalPrice
    ? `₹${product.originalPrice.toLocaleString('en-IN')}`
    : null;

  return (
    <article
      className="product-card"
      data-testid={`product-card-${product.id}`}
      aria-label={product.name}
    >
      {/* Clickable Image Section */}
      <Link to={`/products/${product.id}`} className="product-thumb-wrap">
        <span className="category-tag">{product.category}</span>
        <span className="stock-tag">In Stock ({product.stock})</span>
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
      </Link>

      {/* Card Body */}
      <div className="product-card-body">
        <Link to={`/products/${product.id}`}>
          <h3 className="product-card-title">{product.name}</h3>
        </Link>

        {/* Rating Row */}
        <div className="product-meta-row">
          <Star size={14} fill="currentColor" />
          <span style={{ fontWeight: 700 }}>{product.rating}</span>
          <span className="reviews-count">({product.reviewsCount} reviews)</span>
        </div>

        {/* Description snippet */}
        <p className="product-card-desc">{product.desc}</p>

        {/* Footer with Price and Add to Cart */}
        <div className="product-card-footer">
          <div className="price-box">
            <span className="price-current">{formattedPrice}</span>
            {formattedOriginalPrice && (
              <span className="price-original">{formattedOriginalPrice}</span>
            )}
          </div>

          <button
            type="button"
            className="btn-add-cart"
            onClick={handleAddToCart}
            data-testid="add-to-cart-button"
            aria-label={`Add ${product.name} to cart`}
            style={justAdded ? { background: 'var(--success)' } : undefined}
          >
            {justAdded ? (
              <>
                <Check size={15} /> Added
              </>
            ) : (
              <>
                <Plus size={15} /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
