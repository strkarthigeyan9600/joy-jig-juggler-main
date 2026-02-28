// ─── Utility: Local knowledge-base responder ─────────────────────────────────

/**
 * Simple keyword-matching responder using a small built-in cultural knowledge
 * base.  Used as a fallback when Gemini API is unavailable.
 */

const KB = {
  diwali:
    "Diwali is the Hindu festival of lights celebrated mainly in India and Nepal. It symbolizes the victory of light over darkness and knowledge over ignorance. Customs include lighting oil lamps, sharing sweets, family gatherings, and fireworks. Visitors should respect temple etiquette and local safety rules.",
  carnival:
    "Carnival (e.g., Brazil, Trinidad) is a lively pre-Lenten celebration with parades, music, costumes, and dancing. It blends African, European, and indigenous traditions. Expect crowds; take normal safety precautions and secure belongings.",
  hanami:
    "Hanami is the Japanese custom of viewing cherry blossoms (sakura) in spring. People hold picnics under the trees and enjoy daytime and evening displays. Be respectful, clean up after gatherings, and follow local park rules.",
  "day of the dead":
    "Día de los Muertos (Day of the Dead) is a Mexican holiday honoring ancestors with altars (ofrendas), marigolds, food offerings, and processions. It's a joyful remembrance; respect private altars and ask before photographing family rituals.",
  holi:
    "Holi is an ancient Hindu festival known as the festival of colors, celebrated with colored powders, music, and dancing. It's a time of joy and forgiveness. When participating, consider wearing older clothes, and be mindful of those who may not wish to join.",
  obon:
    "Obon is a Japanese Buddhist festival honoring ancestors, with family reunions, lanterns, and Bon Odori dances. Customs vary by region; be respectful at temples and during processions.",
  ramadan:
    "Ramadan is the Muslim month of fasting from dawn until sunset. It's a time for reflection, prayer, charity, and community. Visitors should be mindful of fasting times and local practices; avoid eating or drinking in public during daylight hours in conservative areas.",
  oktoberfest:
    "Oktoberfest in Munich is a large folk festival featuring beer tents, traditional music, costumes (lederhosen, dirndl), and fairground attractions. Book ahead and be aware of crowds and public-transport timings.",
  "mardi gras":
    "Mardi Gras is a carnival celebration in New Orleans and other regions with parades, music, costumes, and community events. Expect large crowds; follow local guidance for safety and respectful behavior.",
};

const KEYWORD_RESPONSES = {
  etiquette:
    "Respect for local customs is always important. Research before you travel: dress codes, temple behaviour, and dining etiquette vary widely between cultures.",
  history:
    "Every culture has a rich history. Feel free to ask about a specific place, festival, or tradition and I'll share what I know!",
  safety:
    "When visiting cultural events: stay aware of your surroundings, keep belongings secure, follow local guidance, and have emergency contacts handy.",
};

const FALLBACK =
  "If you tell me a place, festival, or topic (e.g., 'Diwali in India' or 'etiquette in Japan'), I can provide historical background, etiquette, visiting tips, and safety notes.";

/**
 * Attempts to match user message against local knowledge base.
 * @param {string} message – user's question
 * @returns {string|null} – matched response or null
 */
function localResponder(message) {
  const lower = message.toLowerCase();

  // Check cultural KB
  for (const [key, answer] of Object.entries(KB)) {
    if (lower.includes(key)) return answer;
  }

  // Check keyword fallbacks
  for (const [key, answer] of Object.entries(KEYWORD_RESPONSES)) {
    if (lower.includes(key)) return answer;
  }

  return FALLBACK;
}

module.exports = { localResponder };
