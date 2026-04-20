import passport from 'passport';
import { signToken, attachCookie, clearCookie } from '../config/jwt.js';
import { sanitizeUser } from '../services/authService.js';

/**
 * GET /auth/google
 * Initiates Google OAuth flow.
 */
export const googleAuth = passport.authenticate('google', {
  scope: ['profile', 'email'],
  session: false,
});

/**
 * GET /auth/google/callback
 * Handles Google callback, issues JWT, redirects to client.
 */
export const googleCallback = [
  passport.authenticate('google', {
    session: false,
    failureRedirect: `${process.env.CLIENT_URL}/login?error=oauth_failed`,
  }),
  (req, res) => {
    const token = signToken({ id: req.user.id });
    attachCookie(res, token);
    res.redirect(`${process.env.CLIENT_URL}/dashboard`);
  },
];

/**
 * GET /auth/me
 * Returns the currently authenticated user.
 */
export const getMe = (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
};

/**
 * POST /auth/logout
 * Clears the JWT cookie.
 */
export const logout = (req, res) => {
  clearCookie(res);
  res.json({ message: 'Logged out successfully' });
};
