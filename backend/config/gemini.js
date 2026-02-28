// ─── Config: Google Gemini client ─────────────────────────────────────────────
const { GoogleGenerativeAI } = require("@google/generative-ai");

/**
 * Initialises and exports a singleton Gemini generative model.
 * Throws at import-time if GEMINI_API_KEY is missing.
 */
const getGeminiModel = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    console.warn(
      "⚠️  GEMINI_API_KEY is not set – AI features will use fallback responses."
    );
    return null;
  }
  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
};

module.exports = { getGeminiModel };
