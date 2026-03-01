const express = require("express");
const router = express.Router();
const { getStoryChapters, generateChapterStory, getChapterById } = require("../controllers/storyController");
const { aiLimiter } = require("../middleware/rateLimiter");

router.get("/chapters", getStoryChapters);
router.get("/chapter/:id", getChapterById);
router.post("/generate", aiLimiter, generateChapterStory);

module.exports = router;