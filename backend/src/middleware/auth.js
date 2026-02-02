import jwt from 'jsonwebtoken';
import { sendError } from '../utils/errors.js';
import User from '../models/User.js';

/**
 * Protect routes: require valid JWT (from cookie or Authorization header).
 * Attaches req.user for use in controllers.
 */
export async function protect(req, res, next) {
  try {
    const token =
      req.cookies?.token ||
      (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')
        ? req.headers.authorization.split(' ')[1]
        : null);

    if (!token) {
      return sendError(res, 401, 'Not authorized. Please log in.');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return sendError(res, 401, 'User not found');
    }
    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return sendError(res, 401, 'Invalid or expired token');
    }
    next(err);
  }
}
