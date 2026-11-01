export interface Product {
  id: string;
  name: string;
  category: string;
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

export interface ProductQueryParams {
  category?: string;
  search?: string;
  sort?: 'price-asc' | 'price-desc' | 'rating' | 'featured';
  limit?: number;
  page?: number;
}
