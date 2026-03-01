// ─── Service: Gemini AI integration ──────────────────────────────────────────
const { getGeminiModel } = require("../config/gemini");

let model = null;

/**
 * Lazily initialise the Gemini model on first use.
 */
function ensureModel() {
  if (!model) {
    model = getGeminiModel();
  }
  return model;
}

// ─── Chat (conversational) ───────────────────────────────────────────────────

/**
 * Send a conversational message to Gemini with history context.
 * @param {string} message  – the user's latest message
 * @param {Array<{role: string, content: string}>} history – prior messages
 * @returns {Promise<string>} – Gemini's reply text
 */
async function chat(message, history = []) {
  const gemini = ensureModel();
  if (!gemini) return null; // caller should fall back

  // Build conversation context
  const systemPrompt =
    "You are a knowledgeable and friendly cultural heritage guide. " +
    "You help users learn about world cultures, festivals, historical sites, " +
    "traditions, etiquette, and travel tips. Keep answers informative yet concise. " +
    "If you don't know something, say so honestly.";

  const historyText = history
    .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
    .join("\n");

  const prompt = `${systemPrompt}\n\n${historyText}\nUser: ${message}\nAssistant:`;

  const result = await gemini.generateContent(prompt);
  const response = result.response;
  return response.text();
}

// ─── Story generation ────────────────────────────────────────────────────────

/**
 * Generate a historical storytelling script about a given topic.
 * @param {string} title – topic / title for the story
 * @returns {Promise<string>} – generated story text (500-700 words)
 */
async function generateStory(title) {
  const gemini = ensureModel();
  if (!gemini) {
    return getFallbackStory(title);
  }

  const prompt =
    `Write an engaging historical storytelling script about "${title}". ` +
    "Requirements:\n" +
    "- Between 500 and 700 words\n" +
    "- Use accurate historical facts\n" +
    "- Follow a structured narrative arc (introduction, rising action, climax, conclusion)\n" +
    "- Use vivid, descriptive language that brings history to life\n" +
    "- Include specific dates, names, and places where relevant\n" +
    "- Make it suitable for narration or educational content";

  try {
    const result = await gemini.generateContent(prompt);
    return result.response.text();
  } catch (err) {
    console.warn(`[geminiService] generateStory fallback (${err?.message?.slice(0, 60)})`);
    return getFallbackStory(title);
  }
}

// ─── Video script generation ─────────────────────────────────────────────────

/**
 * Generate a video script about a given topic.
 * @param {string} title – topic / title
 * @returns {Promise<{narration: string, scenes: string[], visuals: string[], musicSuggestion: string}>}
 */
async function generateVideoScript(title) {
  const gemini = ensureModel();
  if (!gemini) {
    return getFallbackVideoScript(title);
  }

  const prompt =
    `Generate a video script about "${title}" for a cultural/historical short documentary.\n\n` +
    "Return a JSON object (and ONLY a JSON object, no markdown fencing) with these keys:\n" +
    '- "narration": full narration script as a single string\n' +
    '- "scenes": array of scene descriptions (5-8 scenes)\n' +
    '- "visuals": array of visual prompts for each scene (same length as scenes)\n' +
    '- "musicSuggestion": a single string suggesting background music style/genre';

  try {
    const result = await gemini.generateContent(prompt);
    const text = result.response.text();
    try {
      const cleaned = text.replace(/```json\s*/gi, "").replace(/```\s*/gi, "");
      return JSON.parse(cleaned);
    } catch {
      return {
        narration: text,
        scenes: [`Scene about ${title}`],
        visuals: [`Visual of ${title}`],
        musicSuggestion: "Cinematic orchestral music",
      };
    }
  } catch (err) {
    // Gemini quota / network error — return rich offline fallback
    console.warn(`[geminiService] generateVideoScript fallback (${err?.message?.slice(0, 60)})`);
    return getFallbackVideoScript(title);
  }
}

// ─── Fallbacks (when Gemini API key is missing) ──────────────────────────────

function getFallbackStory(title) {
  return (
    `# The Story of ${title}\n\n` +
    `The tale of ${title} stretches back through the corridors of time, ` +
    `weaving together threads of culture, triumph, and transformation. ` +
    `This is a placeholder story — please configure your GEMINI_API_KEY ` +
    `in the .env file to generate real AI-powered historical narratives.\n\n` +
    `To get started:\n` +
    `1. Visit https://aistudio.google.com/apikey\n` +
    `2. Create a free API key\n` +
    `3. Add it to backend/.env as GEMINI_API_KEY=your_key`
  );
}

function getFallbackVideoScript(title) {
  return {
    narration: `Welcome to our exploration of ${title}. [Placeholder — set GEMINI_API_KEY]`,
    scenes: [
      `Opening shot: Panoramic view related to ${title}`,
      `Historical context and origins`,
      `Key moments and turning points`,
      `Modern-day significance`,
      `Closing reflection`,
    ],
    visuals: [
      `Wide establishing shot`,
      `Historical imagery / maps`,
      `Dramatic re-enactment visuals`,
      `Contemporary footage`,
      `Sunset / reflective closing shot`,
    ],
    musicSuggestion:
      "Cinematic orchestral with regional instruments — set GEMINI_API_KEY for AI suggestions",
  };
}

module.exports = { chat, generateStory, generateVideoScript };
