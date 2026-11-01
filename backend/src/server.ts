import { app } from './app';
import { ENV } from './config/env';

const server = app.listen(ENV.PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 [BACKEND] Faha Shop API running at http://localhost:${ENV.PORT}`);
  console.log(`📡 [HEALTH]  GET http://localhost:${ENV.PORT}/health`);
  console.log(`📦 [PRODUCTS] GET http://localhost:${ENV.PORT}/api/products`);
  console.log(`🌐 [CORS]    Accepting requests from: ${ENV.CORS_ORIGIN}`);
  console.log(`======================================================\n`);
});

// Handle graceful shutdown signals
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('HTTP server closed.');
    process.exit(0);
  });
});
