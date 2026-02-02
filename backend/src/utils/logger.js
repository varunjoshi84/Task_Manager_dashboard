/**
 * Simple logger - in production you might use winston/pino.
 * Keeps console format consistent.
 */
export const logger = {
  info: (msg, ...args) => console.log(`[INFO] ${msg}`, ...args),
  error: (msg, ...args) => console.error(`[ERROR] ${msg}`, ...args),
};
