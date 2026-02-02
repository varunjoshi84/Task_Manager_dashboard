/**
 * Centralized error response helper.
 * Never sends stack traces to client.
 */
export function sendError(res, statusCode, message, details = null) {
  const payload = { success: false, message };
  if (details && process.env.NODE_ENV !== 'production') {
    payload.details = details;
  }
  return res.status(statusCode).json(payload);
}
