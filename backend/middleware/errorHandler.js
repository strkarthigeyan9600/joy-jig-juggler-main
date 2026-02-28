// ─── Middleware: Centralized error handler ───────────────────────────────────

/**
 * Express error-handling middleware.
 * Catches all errors thrown or passed via next(err) and returns a
 * consistent JSON error response.
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, _next) => {
  console.error("❌  Error:", err.message);
  if (process.env.NODE_ENV === "development") {
    console.error(err.stack);
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

module.exports = errorHandler;
