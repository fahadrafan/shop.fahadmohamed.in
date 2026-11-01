import { Request, Response, NextFunction } from 'express';
import { ProductService } from './product.service';
import { AppError } from '../../middleware/error.middleware';
import { ProductQueryParams } from './product.types';

export class ProductController {
  /**
   * GET /api/products
   * Supports query parameters: category, search, sort, limit, page
   */
  public static async getProducts(req: Request, res: Response, next: NextFunction) {
    try {
      const queryParams: ProductQueryParams = {
        category: req.query.category as string | undefined,
        search: req.query.search as string | undefined,
        sort: req.query.sort as ProductQueryParams['sort'],
        limit: req.query.limit ? parseInt(req.query.limit as string, 10) : undefined,
        page: req.query.page ? parseInt(req.query.page as string, 10) : undefined,
      };

      const { total, products } = ProductService.getAll(queryParams);

      res.status(200).json({
        success: true,
        count: products.length,
        total,
        data: products,
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * GET /api/products/:id
   * Retrieves single product or throws 404
   */
  public static async getProductById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const product = ProductService.getById(id);

      if (!product) {
        throw new AppError(`Product with ID '${id}' was not found`, 404);
      }

      res.status(200).json({
        success: true,
        data: product,
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * GET /api/products/categories
   * Retrieves all product categories
   */
  public static async getCategories(_req: Request, res: Response, next: NextFunction) {
    try {
      const categories = ProductService.getCategories();

      res.status(200).json({
        success: true,
        count: categories.length,
        data: categories,
      });
    } catch (err) {
      next(err);
    }
  }
}
