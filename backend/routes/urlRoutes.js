import express from 'express';
import {
  createUrl,
  getAllUrls,
  getUrlByCode,
  redirectUrl,
  deleteUrl,
} from '../controllers/urlController.js';
import { validateUrlInput } from '../middleware/validator.js';

const router = express.Router();

// Base: /api/urls
router.route('/')
  .post(validateUrlInput, createUrl)
  .get(getAllUrls);

router.route('/:shortCode')
  .get(getUrlByCode);

router.route('/:shortCode/redirect')
  .get(redirectUrl);

router.route('/:id')
  .delete(deleteUrl);

export default router;
