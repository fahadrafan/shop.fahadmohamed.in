import { Router } from 'express';
import { ProductController } from './product.controller';

const router = Router();

// 1. List all categories (Must be mounted before /:id)
router.get('/categories', ProductController.getCategories);

// 2. Query products catalogue with search, filter, and sorting
router.get('/', ProductController.getProducts);

// 3. Retrieve single product by unique ID
router.get('/:id', ProductController.getProductById);

export const productRouter = router;
