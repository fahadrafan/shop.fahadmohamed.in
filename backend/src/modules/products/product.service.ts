import { productsData } from './product.data';
import { Product, ProductQueryParams } from './product.types';

export class ProductService {
  /**
   * Retrieves products filtered by category, search term, and sorted
   */
  public static getAll(query: ProductQueryParams): { total: number; products: Product[] } {
    let result = [...productsData];

    // 1. Filter by Category
    if (query.category && query.category.toLowerCase() !== 'all') {
      const cat = query.category.toLowerCase();
      result = result.filter(p => p.category.toLowerCase() === cat);
    }

    // 2. Filter by Search Query
    if (query.search && query.search.trim()) {
      const s = query.search.toLowerCase().trim();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(s) ||
          p.desc.toLowerCase().includes(s) ||
          p.category.toLowerCase().includes(s)
      );
    }

    // 3. Sort Order
    if (query.sort) {
      switch (query.sort) {
        case 'price-asc':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          result.sort((a, b) => b.rating - a.rating);
          break;
        case 'featured':
          result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
          break;
      }
    }

    // 4. Pagination / Limit
    const total = result.length;
    if (query.limit && query.limit > 0) {
      const page = query.page && query.page > 0 ? query.page : 1;
      const start = (page - 1) * query.limit;
      result = result.slice(start, start + query.limit);
    }

    return { total, products: result };
  }

  /**
   * Finds a product by its ID
   */
  public static getById(id: string): Product | null {
    const product = productsData.find(p => p.id === id);
    return product || null;
  }

  /**
   * Returns unique categories available in the store
   */
  public static getCategories(): string[] {
    const categoriesSet = new Set(productsData.map(p => p.category));
    return Array.from(categoriesSet);
  }
}
