import express from 'express';
import path from 'path';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

import { connectDB } from './server/config/db';
import authRoutes from './server/routes/authRoutes';
import productRoutes from './server/routes/productRoutes';
import categoryRoutes from './server/routes/categoryRoutes';
import cartRoutes from './server/routes/cartRoutes';
import orderRoutes from './server/routes/orderRoutes';
import adminRoutes from './server/routes/adminRoutes';
import reviewRoutes from './server/routes/reviewRoutes';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(cors());
  app.use(express.json());

  // Connect Database
  await connectDB();

  // Health check API
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'NexusStore E-Commerce API', timestamp: new Date() });
  });

  // REST API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/categories', categoryRoutes);
  app.use('/api/cart', cartRoutes);
  app.use('/api/orders', orderRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/reviews', reviewRoutes);

  // Coupon validation route
  app.post('/api/coupons/validate', (req, res) => {
    const { code } = req.body;
    const coupons: Record<string, number> = {
      SAVE10: 10,
      NEXUS20: 20,
      WELCOME15: 15,
      SUPER50: 50,
    };
    if (!code) {
      res.status(400).json({ message: 'Coupon code is required' });
      return;
    }
    const cleanCode = code.trim().toUpperCase();
    if (coupons[cleanCode]) {
      res.json({
        code: cleanCode,
        discountPercent: coupons[cleanCode],
        message: `Coupon applied! ${coupons[cleanCode]}% off.`,
      });
    } else {
      res.status(400).json({ message: 'Invalid or expired coupon code.' });
    }
  });

  // Centralized Error Handler
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Unhandled API Error:', err);
    res.status(err.status || 500).json({
      message: err.message || 'Internal Server Error',
    });
  });

  // Vite development middleware or static production serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 NexusStore Full-Stack Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start application server:', err);
});
