// ─── Shared cultural data for map, stories, and more ─────────────────────────

const mapFilters = ["All", "Heritage Sites", "Festivals", "Folk Arts", "Temples", "Museums"];

const mapMarkers = [
  // ── Heritage Sites ─────────────────────────────────────────────────────
  {
    id: "red-fort-india",
    lat: 28.6562,
    lng: 77.241,
    label: "Red Fort, Delhi",
    type: "Heritage Sites",
    country: "India",
    description:
      "A UNESCO World Heritage Site built by Mughal Emperor Shah Jahan in 1638. The massive red sandstone fort served as the main residence of Mughal emperors for nearly 200 years.",
    yearBuilt: "1638",
  },
  {
    id: "taj-mahal-india",
    lat: 27.1751,
    lng: 78.0421,
    label: "Taj Mahal, Agra",
    type: "Heritage Sites",
    country: "India",
    description:
      "An ivory-white marble mausoleum commissioned in 1632 by Shah Jahan for his wife Mumtaz Mahal. Widely regarded as the finest example of Mughal architecture.",
    yearBuilt: "1632",
  },
  {
    id: "machu-picchu-peru",
    lat: -13.1631,
    lng: -72.545,
    label: "Machu Picchu, Peru",
    type: "Heritage Sites",
    country: "Peru",
    description:
      "A 15th-century Inca citadel situated on a mountain ridge 2,430 metres above sea level. Built as an estate for Inca emperor Pachacuti.",
    yearBuilt: "c. 1450",
  },
  {
    id: "colosseum-italy",
    lat: 41.8902,
    lng: 12.4922,
    label: "Colosseum, Rome",
    type: "Heritage Sites",
    country: "Italy",
    description:
      "The largest ancient amphitheatre ever built, completed in AD 80. Could hold 50,000–80,000 spectators for gladiatorial contests.",
    yearBuilt: "AD 80",
  },
  {
    id: "petra-jordan",
    lat: 30.3285,
    lng: 35.4444,
    label: "Petra, Jordan",
    type: "Heritage Sites",
    country: "Jordan",
    description:
      "An ancient city famous for its rock-cut architecture and water conduit system. Capital of the Nabataean Kingdom around the 4th century BC.",
    yearBuilt: "c. 312 BC",
  },
  {
    id: "great-wall-china",
    lat: 40.4319,
    lng: 116.5704,
    label: "Great Wall, China",
    type: "Heritage Sites",
    country: "China",
    description:
      "A series of fortifications spanning over 13,000 miles built to protect Chinese states from nomadic groups. Construction began as early as the 7th century BC.",
    yearBuilt: "c. 7th century BC",
  },
  {
    id: "angkor-wat-cambodia",
    lat: 13.4125,
    lng: 103.867,
    label: "Angkor Wat, Cambodia",
    type: "Heritage Sites",
    country: "Cambodia",
    description:
      "The largest religious monument in the world, originally constructed as a Hindu temple dedicated to Vishnu in the early 12th century.",
    yearBuilt: "c. 1150",
  },

  // ── Festivals ──────────────────────────────────────────────────────────
  {
    id: "paris-festival",
    lat: 48.8566,
    lng: 2.3522,
    label: "Fête de la Musique, Paris",
    type: "Festivals",
    country: "France",
    description:
      "An annual music celebration held every June 21st since 1982. Free concerts of every genre fill the streets, parks, and squares of Paris.",
  },
  {
    id: "newyork-cultural-fest",
    lat: 40.7128,
    lng: -74.006,
    label: "NYC Cultural Festival",
    type: "Festivals",
    country: "USA",
    description:
      "New York City hosts hundreds of cultural festivals year-round celebrating the heritage of its diverse communities.",
  },
  {
    id: "rio-carnival-brazil",
    lat: -22.9068,
    lng: -43.1729,
    label: "Rio Carnival, Brazil",
    type: "Festivals",
    country: "Brazil",
    description:
      "The world's largest carnival, held annually before Lent. Features elaborate samba parades, costumes, and attracts millions of visitors.",
  },
  {
    id: "diwali-india",
    lat: 26.9124,
    lng: 75.7873,
    label: "Diwali, Jaipur",
    type: "Festivals",
    country: "India",
    description:
      "The Hindu festival of lights celebrated with oil lamps, fireworks, sweets, and family gatherings. Jaipur's palaces are spectacularly illuminated.",
  },
  {
    id: "oktoberfest-germany",
    lat: 48.1351,
    lng: 11.582,
    label: "Oktoberfest, Munich",
    type: "Festivals",
    country: "Germany",
    description:
      "The world's largest folk festival held annually since 1810. Features Bavarian beer tents, traditional music, costumes, and fairground attractions.",
  },

  // ── Folk Arts ──────────────────────────────────────────────────────────
  {
    id: "tokyo-folk-arts",
    lat: 35.6895,
    lng: 139.6917,
    label: "Kabuki & Noh, Tokyo",
    type: "Folk Arts",
    country: "Japan",
    description:
      "Tokyo is a centre for traditional Japanese performing arts. Kabuki theatre dates to the 1600s; Noh is one of the oldest extant theatre forms in the world.",
  },
  {
    id: "flamenco-spain",
    lat: 37.3891,
    lng: -5.9845,
    label: "Flamenco, Seville",
    type: "Folk Arts",
    country: "Spain",
    description:
      "Flamenco originated in Andalusia, blending Romani, Moorish, and Spanish traditions. It includes cante (singing), toque (guitar), and baile (dance).",
  },
  {
    id: "gamelan-indonesia",
    lat: -7.7956,
    lng: 110.3695,
    label: "Gamelan, Yogyakarta",
    type: "Folk Arts",
    country: "Indonesia",
    description:
      "A traditional ensemble of percussion instruments from Java and Bali. Performances often accompany wayang puppet theatre and ritual ceremonies.",
  },

  // ── Temples ────────────────────────────────────────────────────────────
  {
    id: "brihadeeswarar-india",
    lat: 10.7828,
    lng: 79.1318,
    label: "Brihadeeswarar Temple, Thanjavur",
    type: "Temples",
    country: "India",
    description:
      "Built by Chola Emperor Rajaraja I in 1010 CE, this granite temple is a masterpiece of Dravidian architecture and a UNESCO World Heritage Site.",
    yearBuilt: "1010",
  },
  {
    id: "borobudur-indonesia",
    lat: -7.6079,
    lng: 110.2038,
    label: "Borobudur, Indonesia",
    type: "Temples",
    country: "Indonesia",
    description:
      "The world's largest Buddhist temple, built in the 9th century. Consists of nine stacked platforms topped by a central dome.",
    yearBuilt: "c. 800",
  },
  {
    id: "karnak-egypt",
    lat: 25.7188,
    lng: 32.6573,
    label: "Karnak Temple, Egypt",
    type: "Temples",
    country: "Egypt",
    description:
      "One of the largest religious buildings ever made. Construction spanned over 1,500 years from the Middle Kingdom to the Ptolemaic period.",
    yearBuilt: "c. 2055 BC",
  },

  // ── More Heritage Sites ─────────────────────────────────────────────
  {
    id: "stonehenge-uk",
    lat: 51.1789,
    lng: -1.8262,
    label: "Stonehenge, Wiltshire",
    type: "Heritage Sites",
    country: "United Kingdom",
    description:
      "A prehistoric monument of massive standing stones arranged in a circular layout, built around 3000–2000 BC. Its exact purpose remains one of archaeology's great mysteries.",
    yearBuilt: "c. 3000 BC",
  },
  {
    id: "acropolis-greece",
    lat: 37.9715,
    lng: 23.7257,
    label: "Acropolis of Athens",
    type: "Heritage Sites",
    country: "Greece",
    description:
      "An ancient citadel containing the Parthenon and other monuments, constructed in the 5th century BC. A symbol of Western civilization and democracy.",
    yearBuilt: "c. 447 BC",
  },
  {
    id: "alhambra-spain",
    lat: 37.1761,
    lng: -3.5881,
    label: "Alhambra, Granada",
    type: "Heritage Sites",
    country: "Spain",
    description:
      "A palace and fortress complex built by Moorish sultans in 1238. Renowned for intricate Islamic geometric tilework, muqarnas ceilings, and arcaded courtyards.",
    yearBuilt: "1238",
  },
  {
    id: "chichen-itza-mexico",
    lat: 20.6843,
    lng: -88.5677,
    label: "Chichén Itzá, Mexico",
    type: "Heritage Sites",
    country: "Mexico",
    description:
      "A pre-Columbian Mayan city featuring El Castillo pyramid, the Temple of Warriors, and the Great Ball Court. One of the New Seven Wonders of the World.",
    yearBuilt: "c. 600",
  },
  {
    id: "pyramids-giza-egypt",
    lat: 29.9792,
    lng: 31.1342,
    label: "Pyramids of Giza, Egypt",
    type: "Heritage Sites",
    country: "Egypt",
    description:
      "The only surviving wonder of the ancient world. Built as royal tombs for pharaohs Khufu, Khafre, and Menkaure around 2550–2490 BC.",
    yearBuilt: "c. 2550 BC",
  },
  {
    id: "forbidden-city-china",
    lat: 39.9169,
    lng: 116.3907,
    label: "Forbidden City, Beijing",
    type: "Heritage Sites",
    country: "China",
    description:
      "A palatial complex of 980 buildings that served as the imperial palace for 24 emperors of the Ming and Qing dynasties (1420–1912).",
    yearBuilt: "1420",
  },
  {
    id: "easter-island-chile",
    lat: -27.1127,
    lng: -109.3497,
    label: "Easter Island (Rapa Nui)",
    type: "Heritage Sites",
    country: "Chile",
    description:
      "Famous for its nearly 1,000 monumental stone statues (moai) created by the Rapa Nui people between the 13th and 16th centuries.",
    yearBuilt: "c. 1200",
  },
  {
    id: "tikal-guatemala",
    lat: 17.2219,
    lng: -89.6237,
    label: "Tikal, Guatemala",
    type: "Heritage Sites",
    country: "Guatemala",
    description:
      "One of the largest archaeological sites of the pre-Columbian Maya civilization, featuring towering temple-pyramids that rise above the jungle canopy.",
    yearBuilt: "c. 400 BC",
  },
  {
    id: "versailles-france",
    lat: 48.8049,
    lng: 2.1204,
    label: "Palace of Versailles",
    type: "Heritage Sites",
    country: "France",
    description:
      "The principal royal residence of France from 1682 until 1789. Famous for its Hall of Mirrors, opulent state apartments, and formal French gardens.",
    yearBuilt: "1682",
  },
  {
    id: "uffizi-italy",
    lat: 43.7677,
    lng: 11.2553,
    label: "Uffizi Gallery, Florence",
    type: "Museums",
    country: "Italy",
    description:
      "One of the oldest and most famous art museums in the world. Houses works by Botticelli, Leonardo da Vinci, Michelangelo, and Raphael.",
  },
  {
    id: "met-museum-usa",
    lat: 40.7794,
    lng: -73.9632,
    label: "The Met, New York",
    type: "Museums",
    country: "USA",
    description:
      "The Metropolitan Museum of Art — the largest art museum in the Americas. Holds over 1.5 million works spanning 5,000 years of culture.",
  },
  {
    id: "national-museum-india",
    lat: 28.6116,
    lng: 77.2196,
    label: "National Museum, New Delhi",
    type: "Museums",
    country: "India",
    description:
      "India's largest museum, housing 200,000+ objects including Harappan artefacts, Mughal miniatures, Buddhist sculptures, and colonial-era collections.",
  },

  // ── More Temples ─────────────────────────────────────────────────────
  {
    id: "hagia-sophia-turkey",
    lat: 41.0086,
    lng: 28.9802,
    label: "Hagia Sophia, Istanbul",
    type: "Temples",
    country: "Turkey",
    description:
      "Built in 537 AD as a Byzantine cathedral, later converted to an Ottoman mosque, and now a UNESCO World Heritage Site. Famous for its enormous dome.",
    yearBuilt: "537",
  },
  {
    id: "golden-temple-india",
    lat: 31.6200,
    lng: 74.8765,
    label: "Golden Temple, Amritsar",
    type: "Temples",
    country: "India",
    description:
      "Harmandir Sahib, the holiest shrine of Sikhism, built in 1604. The temple is covered with gold leaf and surrounded by the sacred Amrit Sarovar pool.",
    yearBuilt: "1604",
  },
  {
    id: "shwedagon-myanmar",
    lat: 16.7985,
    lng: 96.1497,
    label: "Shwedagon Pagoda, Yangon",
    type: "Temples",
    country: "Myanmar",
    description:
      "A gilded stupa rising 98 metres, said to enshrine eight hairs of the Buddha. Considered one of the most sacred Buddhist sites in the world.",
    yearBuilt: "c. 600 BC",
  },
  {
    id: "potala-palace-tibet",
    lat: 29.6575,
    lng: 91.1175,
    label: "Potala Palace, Lhasa",
    type: "Temples",
    country: "China (Tibet)",
    description:
      "Former winter residence of the Dalai Lamas, towering 13 stories at 3,700 m altitude. A masterpiece of Tibetan architecture and a UNESCO site.",
    yearBuilt: "1649",
  },

  // ── More Festivals ────────────────────────────────────────────────────
  {
    id: "holi-mathura-india",
    lat: 27.4924,
    lng: 77.6737,
    label: "Holi Festival, Mathura",
    type: "Festivals",
    country: "India",
    description:
      "The festival of colours celebrated with zeal in Mathura and Vrindavan, birthplace of Lord Krishna. Coloured powders and water are thrown in joyous celebration.",
  },
  {
    id: "songkran-thailand",
    lat: 18.7883,
    lng: 98.9853,
    label: "Songkran (Thai New Year), Chiang Mai",
    type: "Festivals",
    country: "Thailand",
    description:
      "Thailand's traditional New Year water festival held in April. Chiang Mai's streets become a city-wide water fight symbolising purification and renewal.",
  },
  {
    id: "lantern-festival-taiwan",
    lat: 25.0797,
    lng: 121.5625,
    label: "Lantern Festival, Taipei",
    type: "Festivals",
    country: "Taiwan",
    description:
      "Thousands of sky lanterns are released into the night sky at the end of Chinese New Year. Each lantern carries written wishes for health and happiness.",
  },

  // ── More Folk Arts ────────────────────────────────────────────────────
  {
    id: "mask-dance-bhutan",
    lat: 27.4712,
    lng: 89.6339,
    label: "Tsechu Mask Dance, Thimphu",
    type: "Folk Arts",
    country: "Bhutan",
    description:
      "Annual religious festivals featuring elaborate masked dances (cham) performed by monks to ward off evil spirits and bring good luck.",
  },
  {
    id: "samba-rio-brazil",
    lat: -22.8943,
    lng: -43.1781,
    label: "Samba Schools, Rio de Janeiro",
    type: "Folk Arts",
    country: "Brazil",
    description:
      "Rio's samba schools are cultural communities that train year-round for the annual Carnival parade, preserving Afro-Brazilian music and dance traditions.",
  },

  // ── Museums ────────────────────────────────────────────────────────────
  {
    id: "louvre-france",
    lat: 48.8606,
    lng: 2.3376,
    label: "Louvre Museum, Paris",
    type: "Museums",
    country: "France",
    description:
      "The world's most-visited museum. Home to the Mona Lisa, Venus de Milo, and over 380,000 objects spanning 11,000 years of civilization.",
  },
  {
    id: "british-museum-uk",
    lat: 51.5194,
    lng: -0.127,
    label: "British Museum, London",
    type: "Museums",
    country: "United Kingdom",
    description:
      "Founded in 1753, it houses a vast collection of world art and artefacts including the Rosetta Stone and the Elgin Marbles.",
  },
  {
    id: "national-museum-japan",
    lat: 35.7189,
    lng: 139.7767,
    label: "Tokyo National Museum",
    type: "Museums",
    country: "Japan",
    description:
      "Japan's oldest and largest museum, featuring the most extensive collection of Japanese art and Asian antiquities in the world.",
  },
];

const mapStats = [
  { value: "500+", label: "Heritage Sites" },
  { value: "300+", label: "Cultural Festivals" },
  { value: "200+", label: "Folk Traditions" },
  { value: "120+", label: "Countries" },
];

const storyChapters = [
  {
    id: "legend-temple",
    num: 1,
    title: "The Legend of the Temple",
    duration: "5 min",
    summary: "Discover the sacred origins and myths behind South India's most revered temple.",
  },
  {
    id: "ancient-rituals",
    num: 2,
    title: "Ancient Rituals & Ceremonies",
    duration: "7 min",
    summary: "Explore the devotional practices passed down through generations.",
  },
  {
    id: "architectural-marvels",
    num: 3,
    title: "Architectural Marvels",
    duration: "6 min",
    summary: "Uncover the engineering genius of Dravidian temple architecture.",
  },
  {
    id: "stories-from-stones",
    num: 4,
    title: "Stories from the Stones",
    duration: "8 min",
    summary: "Read the narratives carved into every pillar and wall.",
  },
  {
    id: "legacy-preservation",
    num: 5,
    title: "Legacy & Preservation",
    duration: "6 min",
    summary: "How communities and governments work together to preserve these cultural treasures.",
  },
  {
    id: "cultural-impact",
    num: 6,
    title: "The Cultural Impact",
    duration: "7 min",
    summary: "Understand how these temples shaped art, philosophy, and daily life across centuries.",
  },
];

// Suggested questions for the chat
const suggestedQuestions = [
  "What is Diwali and how is it celebrated?",
  "Tell me about the history of the Taj Mahal",
  "What are the customs of Japanese tea ceremony?",
  "Explain the significance of Carnival in Brazil",
  "What etiquette should I follow visiting temples in India?",
  "Tell me about ancient Egyptian festivals",
];

module.exports = {
  mapFilters,
  mapMarkers,
  mapStats,
  storyChapters,
  suggestedQuestions,
};