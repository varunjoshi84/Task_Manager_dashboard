import { sendError } from '../utils/errors.js';
import { logger } from '../utils/logger.js';

/**
 * Global error handler. Catches all errors from routes/controllers.
 * Logs internally but never exposes stack traces to client.
 */
export function errorHandler(err, req, res, next) {
  logger.error(err.message);

  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return sendError(res, 400, 'Validation failed', details);
  }
  if (err.name === 'JsonWebTokenError') {
    return sendError(res, 401, 'Invalid token');
  }
  if (err.code === 11000) {
    return sendError(res, 400, 'A user with this email already exists');
  }

  const status = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  sendError(res, status, message);
}
