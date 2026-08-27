import express from 'express';
import { redirectUrl } from '../controllers/urlController.js';

const router = express.Router();

// Root shortcode redirection: GET /:shortCode
router.get('/:shortCode', redirectUrl);

export default router;
