import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

// 1. CORS Configuration (Allows frontend on port 5173 to call this API)
app.use(
  cors({
    origin: CORS_ORIGIN,
    credentials: true,
  })
);

// 2. Body Parser Middleware (Parses raw JSON payload into req.body)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Health Check Endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    message: 'Backend server is running healthy',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// 4. API Welcome / Base Endpoint
app.get('/api', (_req: Request, res: Response) => {
  res.status(200).json({
    name: 'Faha Shop Mock E-Commerce API',
    version: '1.0.0',
    status: 'active',
    endpoints: {
      health: '/health',
      products: '/api/products (Phase 2)',
      auth: '/api/auth (Phase 4)',
      cart: '/api/cart (Phase 6)',
      orders: '/api/orders (Phase 7)',
    },
  });
});

// 5. Catch-All 404 for Unknown Endpoints
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
});

// 6. Global Error Handling Middleware
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('💥 Unhandled Server Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'production' ? 'An unexpected error occurred' : err.message,
  });
});

// 7. Start Listening on HTTP Port
app.listen(PORT, () => {
  console.log(`🚀 [BACKEND] Faha Shop API running at http://localhost:${PORT}`);
  console.log(`📡 [HEALTH] Health check available at http://localhost:${PORT}/health`);
  console.log(`🌐 [CORS] Accepting requests from: ${CORS_ORIGIN}`);
});
