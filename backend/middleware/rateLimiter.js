// ─── Middleware: Rate limiter ─────────────────────────────────────────────────
const rateLimit = require("express-rate-limit");

/**
 * General API rate limiter – 100 requests per 15 minutes per IP.
 */
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests, please try again later." },
});

/**
 * Stricter limiter for AI endpoints – 30 requests per 15 minutes per IP.
 */
const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many AI requests, please slow down and try again later.",
  },
});

module.exports = { apiLimiter, aiLimiter };
