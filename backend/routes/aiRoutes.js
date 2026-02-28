// ─── Routes: AI features ─────────────────────────────────────────────────────
const express = require("express");
const router = express.Router();
const { generateStory, generateVideoScript } = require("../controllers/aiController");
const { requireBodyFields } = require("../middleware/validator");
const { aiLimiter } = require("../middleware/rateLimiter");

// POST /api/ai/generate-story        – AI historical story generation
router.post(
  "/generate-story",
  aiLimiter,
  requireBodyFields(["title"]),
  generateStory
);

// POST /api/ai/generate-video-script – AI video script generation
router.post(
  "/generate-video-script",
  aiLimiter,
  requireBodyFields(["title"]),
  generateVideoScript
);

module.exports = router;
