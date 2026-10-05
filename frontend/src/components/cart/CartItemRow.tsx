import React from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { CartItem } from '../../types';
import { useCart } from '../../context/CartContext';

interface CartItemRowProps {
  item: CartItem;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const lineTotal = item.product.price * item.quantity;

  return (
    <div
      className="cart-item-row"
      data-testid={`cart-item-${item.product.id}`}
    >
      {/* Product Thumbnail */}
      <div className="cart-item-thumb">
        <img src={item.product.image} alt={item.product.name} />
      </div>

      {/* Item Details */}
      <div className="cart-item-details">
        <div>
          <div className="cart-item-name">{item.product.name}</div>
          <div className="cart-item-unit-price">
            ₹{item.product.price.toLocaleString('en-IN')} each
          </div>
        </div>

        {/* Quantity Controls & Stepper */}
        <div className="stepper-container">
          <button
            type="button"
            className="stepper-btn"
            onClick={() => updateQuantity(item.product.id, -1)}
            aria-label={`Decrease quantity of ${item.product.name}`}
            data-testid={`decrease-qty-${item.product.id}`}
          >
            <Minus size={13} />
          </button>

          <span
            className="stepper-count"
            data-testid={`item-qty-${item.product.id}`}
          >
            {item.quantity}
          </span>

          <button
            type="button"
            className="stepper-btn"
            onClick={() => updateQuantity(item.product.id, 1)}
            disabled={item.quantity >= item.product.stock}
            aria-label={`Increase quantity of ${item.product.name}`}
            data-testid={`increase-qty-${item.product.id}`}
          >
            <Plus size={13} />
          </button>

          <button
            type="button"
            onClick={() => removeFromCart(item.product.id)}
            style={{ color: 'var(--text-dim)', marginLeft: '6px' }}
            title="Remove item"
            aria-label={`Remove ${item.product.name} from cart`}
            data-testid={`remove-item-${item.product.id}`}
          >
            <Trash2 size={15} />
          </button>

          {/* Line Total */}
          <span
            className="cart-item-line-total"
            data-testid={`line-total-${item.product.id}`}
          >
            ₹{lineTotal.toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </div>
  );
};
