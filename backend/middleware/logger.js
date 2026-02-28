// ─── Middleware: Request logger (wraps morgan) ───────────────────────────────
const morgan = require("morgan");

/**
 * Returns a pre-configured morgan logger.
 * Uses "dev" format in development, "combined" in production.
 */
const requestLogger = () => {
  const format = process.env.NODE_ENV === "production" ? "combined" : "dev";
  return morgan(format);
};

module.exports = requestLogger;
