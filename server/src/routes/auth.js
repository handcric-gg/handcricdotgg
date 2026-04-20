import { Router } from 'express';
import {
  googleAuth,
  googleCallback,
  getMe,
  logout,
} from '../controllers/authController.js';
import { devLogin } from '../controllers/devController.js';
import { authenticate } from '../middlewares/auth.js';

const router = Router();

// GET /auth/google  – start OAuth flow
router.get('/google', googleAuth);

// GET /auth/google/callback  – OAuth callback
router.get('/google/callback', googleCallback);

// GET /auth/me  – get current user (protected)
router.get('/me', authenticate, getMe);

// POST /auth/logout  – clear cookie
router.post('/logout', authenticate, logout);

// POST /auth/dev-login  – dev-only admin bypass (blocked in production)
router.post('/dev-login', devLogin);

export default router;
