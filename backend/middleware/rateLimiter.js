// ─── Middleware: Rate limiter ─────────────────────────────────────────────────
const rateLimit = require("express-rate-limit");

const isDev = process.env.NODE_ENV !== "production";

/**
 * General API rate limiter – 200 requests per 15 minutes per IP.
 * Skipped entirely in development.
 */
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => isDev,
  message: { error: "Too many requests, please try again later." },
});

/**
 * AI endpoint limiter – 100 requests per 15 minutes per IP.
 * Skipped entirely in development so testing never gets blocked.
 */
const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => isDev,
  message: {
    error: "Too many AI requests, please slow down and try again later.",
  },
});

module.exports = { apiLimiter, aiLimiter };
