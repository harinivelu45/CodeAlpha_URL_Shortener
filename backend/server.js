import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { connectDB } from './config/db.js';
import urlRoutes from './routes/urlRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import redirectRoutes from './routes/redirectRoutes.js';
import { notFoundHandler, globalErrorHandler } from './middleware/errorHandler.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';

// Connect to Database
connectDB();

// Security Middlewares
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// CORS Configuration - Permissive for LAN devices, mobile browsers, and configured clients
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests from any origin in dev / mobile LAN testing
      return callback(null, true);
    },
    credentials: true,
  })
);

// HTTP Request Logger
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Request Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    service: 'LinkForge API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// Primary REST Endpoints
app.use('/api/urls', urlRoutes);
app.use('/api/analytics', analyticsRoutes);

// Root Direct Short Link Redirection (e.g. GET /:shortCode)
app.use('/', redirectRoutes);

// Error Handling Middlewares
app.use(notFoundHandler);
app.use(globalErrorHandler);

// Start HTTP Server binding to HOST (0.0.0.0 ensures cross-device LAN access)
const server = app.listen(PORT, HOST, () => {
  const displayHost = HOST === '0.0.0.0' ? 'localhost (and all network interfaces)' : HOST;
  console.log(`========================================`);
  console.log(`🚀 LinkForge Server running on http://${displayHost}:${PORT}`);
  console.log(`🔗 API Base: http://localhost:${PORT}/api`);
  console.log(`🌐 Base Redirection URL: ${process.env.BASE_URL || `http://localhost:${PORT}`}`);
  console.log(`📱 Cross-device Mobile LAN Support: Active on 0.0.0.0:${PORT}`);
  console.log(`========================================`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('[LinkForge Unhandled Rejection]:', err.message);
});

export default app;
