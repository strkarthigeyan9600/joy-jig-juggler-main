const asyncHandler = require("../utils/asyncHandler");
const geminiService = require("../services/geminiService");
const { storyChapters } = require("../data/culturalData");

// In-memory story cache to avoid re-generating the same chapter
const storyCache = new Map();

const getStoryChapters = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    chapters: storyChapters,
  });
});

const generateChapterStory = asyncHandler(async (req, res) => {
  const { chapterId, title } = req.body;

  const chapter = chapterId
    ? storyChapters.find((item) => item.id === chapterId)
    : null;

  const storyTitle = chapter?.title || (typeof title === "string" ? title.trim() : "");

  if (!storyTitle) {
    return res.status(400).json({ error: "chapterId or title is required" });
  }

  // Check cache first
  const cacheKey = storyTitle.toLowerCase();
  if (storyCache.has(cacheKey)) {
    return res.json({
      success: true,
      chapter: chapter || null,
      title: storyTitle,
      story: storyCache.get(cacheKey),
      cached: true,
    });
  }

  const story = await geminiService.generateStory(storyTitle);

  // Cache the result (max 50 entries)
  if (storyCache.size >= 50) {
    const firstKey = storyCache.keys().next().value;
    storyCache.delete(firstKey);
  }
  storyCache.set(cacheKey, story);

  res.json({
    success: true,
    chapter: chapter || null,
    title: storyTitle,
    story,
    cached: false,
  });
});

/**
 * GET /api/stories/chapter/:id
 * Returns a single chapter's metadata.
 */
const getChapterById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const chapter = storyChapters.find((ch) => ch.id === id);
  if (!chapter) {
    return res.status(404).json({ error: "Chapter not found" });
  }
  res.json({ success: true, chapter });
});

module.exports = {
  getStoryChapters,
  generateChapterStory,
  getChapterById,
};