export interface Product {
  id: string;
  name: string;
  category: 'Keyboards' | 'Audio' | 'Accessories' | 'Monitors' | 'Ergonomics' | 'Lighting' | string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  desc: string;
  features: string[];
  image: string;
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface OrderConfirmation {
  orderNumber: string;
  transactionRef: string;
  totalAmount: number;
  items: CartItem[];
  customerName: string;
  shippingAddress: string;
  paymentMethod: string;
  createdAt: string;
}
