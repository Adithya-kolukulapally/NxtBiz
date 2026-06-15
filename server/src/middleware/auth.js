import { verifyAccessToken } from '../config/tokens.js';
import { User } from '../models/User.js';

export async function requireAuth(req, _res, next) {
  try {
    const header = req.get('authorization');
    const bearerToken = header?.startsWith('Bearer ') ? header.slice(7) : null;
    const token = bearerToken || req.cookies?.accessToken;

    if (!token) {
      const error = new Error('Authentication required');
      error.status = 401;
      throw error;
    }

    const decoded = verifyAccessToken(token);
    const user = await User.findById(decoded.sub).select('-passwordHash -refreshTokenHash');

    if (!user || !user.active) {
      const error = new Error('User is inactive or missing');
      error.status = 401;
      throw error;
    }

    req.user = user;
    next();
  } catch (error) {
    error.status = error.status || 401;
    next(error);
  }
}

export function requireRoles(...roles) {
  return (req, _res, next) => {
    if (!roles.includes(req.user?.role)) {
      const error = new Error('Insufficient role permissions');
      error.status = 403;
      next(error);
      return;
    }

    next();
  };
}
