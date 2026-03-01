// ─── Controller: Chat (frontend-compatible) ─────────────────────────────────
const asyncHandler = require("../utils/asyncHandler");
const geminiService = require("../services/geminiService");
const { localResponder } = require("../utils/localKB");
const ChatHistory = require("../models/ChatHistory");
const { v4: uuidv4 } = require("uuid");
const { suggestedQuestions } = require("../data/culturalData");

/**
 * @route   POST /api/chat
 * @desc    Handle chat messages — the primary endpoint the frontend calls.
 *
 * Request body:
 *   { message: string, history?: Array<{role,content}>, mode?: "local"|string }
 *
 * Response:
 *   { reply: string }
 *
 * This matches the exact contract expected by the existing frontend components
 * (ChatBot.tsx and AIGuideSection.tsx).
 */
const handleChat = asyncHandler(async (req, res) => {
  const { message, history = [], mode } = req.body;

  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Message is required" });
  }

  let reply;

  // ── Route by mode ──────────────────────────────────────────────────────
  if (mode === "local") {
    // Use built-in knowledge base
    reply = localResponder(message);
  } else {
    // Try Gemini AI first, fall back to local KB
    try {
      const aiReply = await geminiService.chat(message, history);
      if (aiReply) {
        reply = aiReply;
      } else {
        // Gemini not configured — use local KB
        reply = localResponder(message);
      }
    } catch (err) {
      console.error("Gemini chat error, falling back to local KB:", err.message);
      reply = localResponder(message);
    }
  }

  // ── Persist chat history (best-effort, don't fail the request) ─────────
  try {
    const sessionId = req.headers["x-session-id"] || uuidv4();
    await ChatHistory.findOneAndUpdate(
      { sessionId },
      {
        $push: {
          messages: {
            $each: [
              { role: "user", content: message },
              { role: "assistant", content: reply },
            ],
          },
        },
      },
      { upsert: true, new: true }
    );
  } catch (dbErr) {
    // Log but don't block response
    console.error("Chat history save error:", dbErr.message);
  }

  res.json({ reply });
});

/**
 * @route   GET /api/chat/suggestions
 * @desc    Return a random set of suggested starter questions.
 */
const getSuggestedQuestions = asyncHandler(async (req, res) => {
  // Return a shuffled subset of 4 questions
  const shuffled = [...suggestedQuestions].sort(() => 0.5 - Math.random());
  res.json({ success: true, questions: shuffled.slice(0, 4) });
});

module.exports = { handleChat, getSuggestedQuestions };
