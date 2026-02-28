// ─── Middleware: Request validation helpers ──────────────────────────────────

/**
 * Factory – returns middleware that checks `req.body` for required fields.
 * @param {string[]} fields – list of required body field names
 */
const requireBodyFields = (fields) => (req, res, next) => {
  const missing = fields.filter(
    (f) => req.body[f] === undefined || req.body[f] === ""
  );
  if (missing.length) {
    return res
      .status(400)
      .json({ error: `Missing required fields: ${missing.join(", ")}` });
  }
  next();
};

/**
 * Validates that `req.params.id` is a valid MongoDB ObjectId.
 */
const validateObjectId = (req, res, next) => {
  const { id } = req.params;
  if (!/^[0-9a-fA-F]{24}$/.test(id)) {
    return res.status(400).json({ error: "Invalid ID format" });
  }
  next();
};

module.exports = { requireBodyFields, validateObjectId };
