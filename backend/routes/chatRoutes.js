// ─── Routes: Chat ────────────────────────────────────────────────────────────
const express = require("express");
const router = express.Router();
const { handleChat, getSuggestedQuestions } = require("../controllers/chatController");

// POST /api/chat  –  the primary endpoint consumed by the frontend
router.post("/", handleChat);

// GET /api/chat/suggestions – suggested starter questions
router.get("/suggestions", getSuggestedQuestions);

module.exports = router;
