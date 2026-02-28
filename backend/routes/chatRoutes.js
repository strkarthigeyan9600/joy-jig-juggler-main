// ─── Routes: Chat ────────────────────────────────────────────────────────────
const express = require("express");
const router = express.Router();
const { handleChat } = require("../controllers/chatController");

// POST /api/chat  –  the primary endpoint consumed by the frontend
router.post("/", handleChat);

module.exports = router;
