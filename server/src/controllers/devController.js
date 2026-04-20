import prisma from '../config/db.js';
import { signToken, attachCookie } from '../config/jwt.js';
import { sanitizeUser } from '../services/authService.js';

const DEV_ADMIN = {
  name: 'Admin',
  email: 'admin@handcric.gg',
  avatar: null,
};

/**
 * POST /auth/dev-login
 * Development-only bypass: creates (or reuses) the admin user and issues a JWT.
 * Blocked entirely in production.
 */
export const devLogin = async (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(404).json({ error: 'Not found' });
  }

  const user = await prisma.user.upsert({
    where: { email: DEV_ADMIN.email },
    update: {},
    create: DEV_ADMIN,
  });

  const token = signToken({ id: user.id });
  attachCookie(res, token);

  res.json({ user: sanitizeUser(user), token });
};
