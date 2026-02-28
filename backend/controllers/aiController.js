// ─── Controller: AI features (story & video script generation) ──────────────
const asyncHandler = require("../utils/asyncHandler");
const geminiService = require("../services/geminiService");

/**
 * @route   POST /api/ai/generate-story
 * @desc    Generate historical storytelling script via Gemini
 *
 * Request:  { title: string }
 * Response: { success: true, story: string }
 */
const generateStory = asyncHandler(async (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }

  const story = await geminiService.generateStory(title.trim());
  res.json({ success: true, story });
});

/**
 * @route   POST /api/ai/generate-video-script
 * @desc    Generate video script (narration, scenes, visuals, music) via Gemini
 *
 * Request:  { title: string }
 * Response: { success: true, narration, scenes, visuals, musicSuggestion }
 */
const generateVideoScript = asyncHandler(async (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }

  const script = await geminiService.generateVideoScript(title.trim());
  res.json({ success: true, ...script });
});

module.exports = { generateStory, generateVideoScript };
