import { verifyToken } from '../config/jwt.js';
import prisma from '../config/db.js';

/**
 * Middleware to protect routes.
 * Reads the JWT from cookie or Authorization header.
 */
export const authenticate = async (req, res, next) => {
  let token;

  // 1. Check HTTP-only cookie
  if (req.cookies?.jwt) {
    token = req.cookies.jwt;
  }
  // 2. Fallback: Bearer token in Authorization header
  else if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ error: 'Not authenticated. Please log in.' });
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }

  const user = await prisma.user.findUnique({ where: { id: decoded.id } });
  if (!user) {
    return res.status(401).json({ error: 'User no longer exists.' });
  }

  req.user = user;
  next();
};
