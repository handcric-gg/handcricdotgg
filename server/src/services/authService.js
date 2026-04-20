import prisma from '../config/db.js';

/**
 * Finds an existing user by Google ID, or creates one if they don't exist.
 * Called by the Passport Google strategy after successful OAuth.
 */
export const findOrCreateGoogleUser = async (profile) => {
  const googleId = profile.id;
  const email = profile.emails?.[0]?.value;
  const name = profile.displayName;
  const avatar = profile.photos?.[0]?.value;

  // Try finding by googleId first
  let user = await prisma.user.findUnique({ where: { googleId } });
  if (user) return user;

  // Fall back to email (user may have registered differently)
  if (email) {
    user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      // Link Google account to existing user
      return prisma.user.update({
        where: { email },
        data: { googleId, avatar: avatar ?? user.avatar },
      });
    }
  }

  // Create new user
  return prisma.user.create({
    data: { googleId, email, name, avatar },
  });
};

/**
 * Returns a public-safe user object (strip sensitive fields).
 */
export const sanitizeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  createdAt: user.createdAt,
});
