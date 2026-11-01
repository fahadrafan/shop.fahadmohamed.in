import express, { Request, Response } from 'express';
import cors from 'cors';
import { ENV } from './config/env';
import { requestLogger } from './middleware/logger.middleware';
import { errorHandler, AppError } from './middleware/error.middleware';
import { productRouter } from './modules/products/product.routes';

const app = express();

// 1. CORS Configuration
app.use(
  cors({
    origin: ENV.CORS_ORIGIN,
    credentials: true,
  })
);

// 2. Body Parser Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Request Logging Middleware
app.use(requestLogger);

// 4. Health Check Endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    message: 'Backend server is running healthy and fine',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    environment: ENV.NODE_ENV,
  });
});

// 5. API Overview / Welcome Endpoint
app.get('/api', (_req: Request, res: Response) => {
  res.status(200).json({
    name: 'Faha Shop REST API',
    version: '1.0.0',
    status: 'active',
    documentation: 'https://github.com/fahadrafan/shop.fahadmohamed.in',
    endpoints: {
      health: 'GET /health',
      productsCatalogue: 'GET /api/products?category=&search=&sort=&limit=&page=',
      productCategories: 'GET /api/products/categories',
      productDetail: 'GET /api/products/:id',
      auth: 'Phase 4 (PostgreSQL + JWT)',
      cart: 'Phase 6 (PostgreSQL Cart)',
      orders: 'Phase 7 (Transactions)',
    },
  });
});

// 6. Mount Feature Routers
app.use('/api/products', productRouter);

// 7. Catch-All for Undefined Routes (404)
app.use((req: Request, _res: Response, next) => {
  next(new AppError(`Endpoint '${req.method} ${req.originalUrl}' does not exist on this server`, 404));
});

// 8. Centralized Error Handling Middleware
app.use(errorHandler);

export { app };
