import express from 'express';
import { getAnalytics } from '../controllers/analyticsController.js';

const router = express.Router();

// Base: /api/analytics
router.route('/')
  .get(getAnalytics);

export default router;
