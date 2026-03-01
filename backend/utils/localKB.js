// ─── Utility: Local knowledge-base responder ─────────────────────────────────

/**
 * Rich keyword-matching responder using a built-in cultural knowledge base.
 * Used as a fallback when Gemini API is unavailable and as the primary
 * responder in "local" mode.
 */

const KB = {
  // ── Festivals ──────────────────────────────────────────────────────────
  diwali:
    "🪔 **Diwali** (Festival of Lights) is celebrated mainly in India and Nepal, symbolizing the victory of light over darkness. Customs include lighting oil lamps (diyas), creating rangoli designs, sharing sweets and gifts, family gatherings, and fireworks. The festival spans five days, with the main night falling on the new moon of Kartik month (Oct/Nov). Visitors should respect temple etiquette, dress modestly, and enjoy but be mindful of noise-sensitive areas.",
  carnival:
    "🎭 **Carnival** (Brazil, Trinidad, Venice) is a vibrant pre-Lenten celebration blending African, European, and indigenous traditions. Rio's Carnival features samba parades at the Sambadrome, elaborate costumes, and street parties (blocos). Venice Carnival is famous for ornate masks. Tips: book accommodation early, secure belongings in large crowds, stay hydrated, and join in respectfully.",
  hanami:
    "🌸 **Hanami** is the beloved Japanese custom of viewing cherry blossoms (sakura), typically from late March to mid-April. Families and friends hold picnics under blooming trees in parks like Ueno, Shinjuku Gyoen, and Maruyama. Evening hanami (yozakura) features illuminated trees. Etiquette: don't break branches, clean up after yourself, arrive early for good spots, and keep noise reasonable.",
  "day of the dead":
    "💀 **Día de los Muertos** (Day of the Dead, Nov 1-2) is a Mexican tradition honoring ancestors with ofrendas (altars), marigold flowers (cempasúchil), sugar skulls, and favourite foods of the departed. It's a joyful remembrance, not a mournful occasion. In Oaxaca and Mixquic, elaborate public celebrations draw visitors. Respect private altars, ask before photographing family rituals, and participate with sincerity.",
  holi:
    "🎨 **Holi** (Festival of Colors) is a Hindu spring festival celebrated with colored powders (gulal), water balloons, music, and dancing. It marks the triumph of good over evil and the arrival of spring. Celebrations are especially vibrant in Mathura, Vrindavan, and Jaipur. Tips: wear old white clothes, protect electronics, use natural colors when possible, and respect those who don't wish to participate.",
  obon:
    "🏮 **Obon** is a Japanese Buddhist festival (Aug 13-16) honoring ancestors. Families reunite, visit graves, and float paper lanterns on rivers. Bon Odori folk dances are performed throughout Japan. Each region has unique customs. Be respectful at temples and during processions; participation in Bon Odori is usually welcomed.",
  ramadan:
    "☪️ **Ramadan** is the holiest month in Islam, observed with fasting from dawn to sunset, increased prayer, charity, and community. Iftar (breaking of fast) meals bring families and communities together. Visitors to Muslim-majority countries should avoid eating/drinking in public during daylight hours, dress modestly, and appreciate the spiritual significance.",
  oktoberfest:
    "🍺 **Oktoberfest** (Munich, late Sept–early Oct) is the world's largest folk festival since 1810. Features 14 main beer tents, traditional Bavarian food, folk music, and fairground rides. Tips: book accommodation months in advance, arrive early for tent seating, try traditional food (pretzels, schweinshaxe), and use public transport — don't drive.",
  "mardi gras":
    "🎉 **Mardi Gras** (Fat Tuesday) is celebrated most famously in New Orleans with parades, krewes, costumes, and jazz music. It marks the day before Ash Wednesday. The Zulu and Rex parades are iconic. Tips: catch beads from floats (don't reach for them on the ground), stay in well-lit areas at night, and experience the music scene on Frenchmen Street.",
  "chinese new year":
    "🧧 **Chinese New Year** (Spring Festival) is the most important traditional holiday in China, celebrated with family reunions, red envelopes (hongbao), dragon and lion dances, temple fairs, and fireworks. Each year is associated with one of 12 zodiac animals. Chinatowns worldwide host vibrant celebrations.",
  "cherry blossom":
    "🌸 **Cherry Blossom festivals** celebrate the fleeting beauty of sakura trees. Besides Japan's hanami, Washington D.C. hosts the National Cherry Blossom Festival each spring, with over 3,000 trees gifted by Japan in 1912. South Korea's Jinhae Cherry Blossom Festival is also spectacular.",
  songkran:
    "💦 **Songkran** (Thai New Year, April 13-15) is celebrated with massive water fights symbolizing purification and washing away bad luck. Traditional celebrations include visiting temples, pouring water on elders' hands for blessings, and building sand pagodas. Chiang Mai hosts the most famous celebrations.",
  lantern:
    "🏮 **Lantern festivals** are celebrated across Asia. The Chinese Lantern Festival marks the end of New Year celebrations with thousands of illuminated lanterns. Taiwan's Pingxi Sky Lantern Festival and Thailand's Yi Peng festival feature spectacular floating lanterns. In Hoi An, Vietnam, lanterns light the ancient town monthly.",

  // ── Heritage Sites ─────────────────────────────────────────────────────
  "taj mahal":
    "🕌 **Taj Mahal** (Agra, India) is an ivory-white marble mausoleum built by Mughal Emperor Shah Jahan (1632-1653) in memory of his wife Mumtaz Mahal. It's considered the finest example of Mughal architecture and a UNESCO World Heritage Site. Visit at sunrise for the most stunning views. Entry is from the south gate; remove shoes when entering the mausoleum.",
  "red fort":
    "🏰 **Red Fort** (Lal Qila, Delhi) is a massive red sandstone fort built by Shah Jahan in 1638–1648 when he moved the Mughal capital from Agra to Delhi. It served as the residence of emperors for nearly 200 years. Every Indian Independence Day (Aug 15), the Prime Minister hoists the national flag here.",
  "machu picchu":
    "🏔️ **Machu Picchu** (Peru) is a 15th-century Inca citadel at 2,430m altitude, built for Emperor Pachacuti around 1450. Rediscovered by Hiram Bingham in 1911. Its precise dry-stone construction and panoramic location remain an engineering marvel. Book permits well in advance; the Inca Trail trek takes 4 days.",
  colosseum:
    "🏟️ **The Colosseum** (Rome, AD 70-80) is the largest ancient amphitheatre, holding 50,000-80,000 spectators. Gladiatorial contests, animal hunts, and mock sea battles were staged here. The underground hypogeum (tunnels) is now open to visitors. Book skip-the-line tickets to avoid long queues.",
  petra:
    "🏛️ **Petra** (Jordan) is a rock-cut ancient city and capital of the Nabataean Kingdom (c. 312 BC). The Treasury (Al-Khazneh) is its most famous facade. Walk through the narrow Siq canyon to reach it. Petra by Night (Mon/Wed/Thu) offers a magical candlelit experience. Wear comfortable walking shoes.",
  "great wall":
    "🧱 **The Great Wall of China** stretches over 13,000 miles, with construction spanning from the 7th century BC to the 17th century. The best-preserved sections near Beijing include Badaling (most accessible), Mutianyu (less crowded), and Jinshanling (for hikers). Spring and autumn offer the best weather.",
  "angkor wat":
    "🛕 **Angkor Wat** (Cambodia) is the world's largest religious monument, built in the early 12th century as a Hindu temple for King Suryavarman II. It later became Buddhist. The sunrise view reflected in the moat is iconic. Buy a multi-day pass to explore the vast temple complex properly.",

  // ── Arts & Traditions ──────────────────────────────────────────────────
  flamenco:
    "💃 **Flamenco** originated in Andalusia, Spain, blending Romani, Moorish, and Spanish traditions. Its three pillars are cante (singing), toque (guitar), and baile (dance). Seville's Triana district and Granada's Sacromonte caves are iconic venues. UNESCO recognizes it as Intangible Cultural Heritage.",
  kabuki:
    "🎭 **Kabuki** is a classical Japanese dance-drama known for elaborate costumes, dramatic makeup (kumadori), and stylized movements. Dating to the early 1600s, it was originally performed by women but later by male actors exclusively. Tokyo's Kabuki-za Theatre is the premier venue.",
  gamelan:
    "🎵 **Gamelan** is a traditional Indonesian ensemble of percussion instruments — metallophones, xylophones, drums, and gongs. Found in Java and Bali, gamelan accompanies wayang (shadow puppet) performances, dance, and ceremonies. Each set is uniquely tuned and considered sacred.",
  "tea ceremony":
    "🍵 **Japanese Tea Ceremony** (Chanoyu/Sadō) is a ritualized preparation and serving of matcha green tea. Rooted in Zen Buddhism, it emphasizes harmony (wa), respect (kei), purity (sei), and tranquility (jaku). Visitors can experience tea ceremonies in Kyoto, Uji, and many cultural centres across Japan.",
  calligraphy:
    "✒️ **Calligraphy** is revered across many cultures — from Arabic and Chinese to Japanese and Indian traditions. East Asian calligraphy uses brush and ink; Arabic calligraphy adorns mosques and manuscripts. It's considered a meditative art form and is often taught as part of cultural education.",

  // ── Countries/regions ──────────────────────────────────────────────────
  japan:
    "🇯🇵 **Japan** offers an extraordinary cultural landscape: ancient temples and shrines, traditional arts (ikebana, origami, kabuki), vibrant festivals (matsuri), exquisite cuisine, and a unique blend of ultramodern and deeply traditional. Must-visit cultural destinations include Kyoto, Nara, Tokyo, and Hiroshima.",
  india:
    "🇮🇳 **India** is a cultural kaleidoscope with thousands of years of history, over 20 official languages, hundreds of festivals, and diverse traditions across its states. From the Taj Mahal to the temples of Tamil Nadu, from Diwali to Holi, from Bollywood to classical Carnatic music — India offers infinite cultural depth.",
  egypt:
    "🇪🇬 **Egypt** is home to one of humanity's oldest civilizations. The Pyramids of Giza, Valley of the Kings, Karnak Temple, and Abu Simbel are just a few iconic sites. Modern Egypt blends ancient heritage with Islamic architecture and a vibrant contemporary culture.",
  italy:
    "🇮🇹 **Italy** is a cultural powerhouse: the Roman Empire's legacy, Renaissance art (Florence), Venetian canals, ancient Pompeii, and rich culinary traditions. UNESCO lists more World Heritage Sites in Italy than any other country. Each region has distinct dialects, cuisine, and customs.",
  mexico:
    "🇲🇽 **Mexico** has a rich cultural heritage from ancient Maya and Aztec civilizations to colonial architecture and vibrant contemporary arts. Day of the Dead, lucha libre, mariachi music, and street food culture are internationally celebrated. Visit Oaxaca, Mexico City, and Chichén Itzá.",
  peru:
    "🇵🇪 **Peru** blends Inca heritage with Spanish colonial culture. Machu Picchu, the Sacred Valley, and Cusco are must-visits. Peruvian cuisine (ceviche, lomo saltado) is world-renowned. Traditional textiles and festivals in the Andes showcase living indigenous culture.",
};

const KEYWORD_RESPONSES = {
  etiquette:
    "🤝 **Cultural Etiquette Tips**: Research before you travel — dress codes, temple behaviour, and dining customs vary widely. In Japan, bow to greet; in Thailand, never touch someone's head; in many Middle Eastern cultures, use your right hand for eating. Remove shoes when entering temples, homes, and some restaurants in Asia. When in doubt, observe locals and ask respectfully.",
  history:
    "📚 **Cultural History**: Every culture has a rich and fascinating history! I know about ancient civilizations (Egypt, Rome, Maya, Inca), Asian empires (Mughal, Chola, Khmer), European heritage, African kingdoms, and much more. Ask me about a specific place, dynasty, art form, or time period and I'll share what I know!",
  safety:
    "🛡️ **Travel Safety for Cultural Events**: Stay aware of your surroundings especially in large crowds. Keep belongings secure (use cross-body bags). Follow local guidance and respect barriers/ropes. Have emergency contacts and your embassy number saved. Stay hydrated at outdoor festivals. Trust your instincts and avoid isolated areas at night.",
  recommend:
    "✨ **Recommendations**: For a cultural journey, consider: Japan (temples + modernity), India (festivals + heritage), Peru (Inca history + cuisine), Italy (art + architecture), Morocco (markets + traditions), or Cambodia (Angkor Wat). Tell me your interests (art, food, history, festivals) and I'll tailor suggestions!",
  food:
    "🍜 **Food & Culture**: Food is central to every culture! Japanese sushi and ramen, Indian curries and biryanis, Italian pasta and pizza, Mexican tacos and mole, Thai pad thai and green curry, Peruvian ceviche — each dish tells a story of trade routes, local ingredients, and traditions. Ask about any country's cuisine!",
  music:
    "🎶 **World Music**: From Indian classical ragas to African drumming, from Celtic folk to Brazilian bossa nova, music reflects a culture's soul. Flamenco in Spain, gamelan in Indonesia, K-pop in Korea, reggae in Jamaica, and jazz in New Orleans — each genre has deep cultural roots. What music tradition interests you?",
  temple:
    "🛕 **Temple Etiquette**: When visiting temples: dress modestly (cover shoulders and knees), remove shoes before entering, speak softly, ask before photographing sacred areas, don't point your feet at religious images (especially in Asia), and follow any posted guidelines. In Hindu temples, walk clockwise. In Buddhist temples, don't turn your back to Buddha statues.",
  greeting:
    "👋 **Greetings Around the World**: A bow in Japan, namaste (palms together) in India, a kiss on each cheek in France, a firm handshake in the US/UK, wai in Thailand, hongi (nose pressing) among Māori in New Zealand. Learning the local greeting shows respect and opens doors to warmer interactions.",
};

const FALLBACK =
  "👋 Welcome to the Cultural Guide! I can help with:\n\n" +
  "• **Festivals** — Diwali, Carnival, Holi, Oktoberfest, and more\n" +
  "• **Heritage Sites** — Taj Mahal, Machu Picchu, Great Wall, Petra…\n" +
  "• **Cultural Etiquette** — temple visits, greetings, dining customs\n" +
  "• **Art & Traditions** — Flamenco, Kabuki, Tea Ceremony, Calligraphy\n" +
  "• **Travel Tips** — safety, food, recommendations\n\n" +
  "Try asking: *'Tell me about Diwali'*, *'What is the Tea Ceremony?'*, or *'Recommend cultural destinations!'*";

/**
 * Attempts to match user message against local knowledge base.
 * @param {string} message – user's question
 * @returns {string} – matched response or fallback
 */
function localResponder(message) {
  const lower = message.toLowerCase();

  // Check cultural KB (longest key first for better matching)
  const sortedKeys = Object.keys(KB).sort((a, b) => b.length - a.length);
  for (const key of sortedKeys) {
    if (lower.includes(key)) return KB[key];
  }

  // Check keyword fallbacks
  for (const [key, answer] of Object.entries(KEYWORD_RESPONSES)) {
    if (lower.includes(key)) return answer;
  }

  // Greeting detection
  if (/^(hi|hello|hey|howdy|greetings|good morning|good evening)/i.test(lower.trim())) {
    return "👋 Hello! I'm your Cultural Guide. Ask me about any festival, heritage site, tradition, or cultural topic from around the world! For example, try: *'Tell me about Diwali'* or *'What should I know before visiting temples in Japan?'*";
  }

  // Thank you detection
  if (/thank|thanks/i.test(lower)) {
    return "You're welcome! 🙏 Feel free to ask about any other culture, festival, or heritage site. I'm here to help you explore the world's cultural treasures!";
  }

  return FALLBACK;
}

module.exports = { localResponder };
