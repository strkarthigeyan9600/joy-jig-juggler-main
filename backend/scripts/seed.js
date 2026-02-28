// ─── scripts/seed.js – Populate MongoDB with demo card data ─────────────────
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const Card = require("../models/Card");

const DEMO_CARDS = [
  {
    title: "Brihadeeswarar Temple",
    shortDescription:
      "A magnificent 11th-century Chola-era temple in Thanjavur, Tamil Nadu — a UNESCO World Heritage Site.",
    detailedDescription:
      "The Brihadeeswarar Temple, also known as the Big Temple, was built by Raja Raja Chola I between 1003 and 1010 CE in Thanjavur, Tamil Nadu, India. It is one of the largest temples in India and a prime example of Dravidian architecture at its finest.\n\nThe temple's vimana (tower) rises to 66 meters, making it one of the tallest in the world. The capstone (kalash) on top weighs approximately 80 tonnes and was placed using an inclined ramp stretching several kilometers. The temple complex includes a massive Nandi bull carved from a single rock, standing 6 meters long and 3 meters high.\n\nThe temple walls feature exquisite Chola-era frescoes and over 250 stone sculptures. The main deity is a massive Shiva Lingam in the sanctum sanctorum. The temple demonstrates the Cholas' mastery of granite construction, mathematical precision, and artistic excellence.\n\nDeclared a UNESCO World Heritage Site in 1987, it continues to be an active place of worship and a testament to the grandeur of the Chola dynasty.",
    imageURL:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Thanjavur_Brihadeeswarar_Temple.jpg/800px-Thanjavur_Brihadeeswarar_Temple.jpg",
    videoURL: "",
  },
  {
    title: "Chola Empire",
    shortDescription:
      "One of the longest-ruling dynasties in South Indian history, renowned for naval power and temple architecture.",
    detailedDescription:
      "The Chola dynasty was one of the most powerful and longest-ruling dynasties in the history of southern India. Originating in the fertile Kaveri River valley in Tamil Nadu, the Cholas rose to prominence in the 9th century CE and reached their zenith under Rajaraja Chola I (985–1014 CE) and his son Rajendra Chola I (1014–1044 CE).\n\nAt its peak, the Chola Empire extended across southern India, Sri Lanka, the Maldives, and even parts of Southeast Asia including the Srivijaya kingdom (modern Indonesia and Malaysia). The Cholas possessed one of the most formidable naval forces in ancient history.\n\nThe dynasty is celebrated for its contributions to art, architecture, literature, and governance. They built magnificent temples including the Brihadeeswarar Temple in Thanjavur, pioneered bronze sculpture techniques (the Nataraja being the most iconic), and developed a sophisticated administrative system with elected local governance bodies.\n\nChola rule left an indelible mark on South and Southeast Asian culture. Their influence on temple architecture, bronze casting, and classical Tamil literature continues to be studied and celebrated worldwide.",
    imageURL:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Chola_Empire_map.svg/800px-Chola_Empire_map.svg.png",
    videoURL: "",
  },
  {
    title: "Diwali – Festival of Lights",
    shortDescription:
      "India's most celebrated festival symbolizing the victory of light over darkness and knowledge over ignorance.",
    detailedDescription:
      "Diwali, also known as Deepavali, is a multi-day Hindu festival of lights celebrated across India and by Hindus, Jains, Sikhs, and Buddhists worldwide. The festival typically falls between mid-October and mid-November.\n\nThe word 'Diwali' comes from the Sanskrit word 'Deepavali,' meaning 'row of lights.' The festival commemorates Lord Rama's return to Ayodhya after 14 years of exile and his victory over the demon king Ravana, as told in the epic Ramayana.\n\nCelebrations span five days and include cleaning and decorating homes, creating rangoli (colorful floor designs), lighting earthen oil lamps (diyas) and candles, bursting firecrackers, wearing new clothes, exchanging gifts and sweets, and performing Lakshmi Puja (worship of the goddess of wealth).\n\nIn Southern India, Diwali commemorates Lord Krishna's victory over the demon Narakasura. For Jains, it marks Lord Mahavira's attainment of Nirvana. Sikhs celebrate Bandi Chhor Divas, commemorating Guru Hargobind's release from imprisonment.\n\nDiwali has become one of the most widely celebrated festivals globally, with festivities held in communities across Asia, Europe, North America, and beyond.",
    imageURL:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Diya_lamp.jpg/800px-Diya_lamp.jpg",
    videoURL: "",
  },
  {
    title: "Hampi – Vijayanagara Empire",
    shortDescription:
      "The awe-inspiring ruins of the Vijayanagara capital, a UNESCO World Heritage Site in Karnataka, India.",
    detailedDescription:
      "Hampi, located in the state of Karnataka, India, was the capital of the mighty Vijayanagara Empire from the 14th to 16th centuries CE. At its zenith, Hampi was one of the largest and richest cities in the world, with a population estimated at over 500,000.\n\nFounded in 1336 by Harihara I and his brother Bukka Raya I, the Vijayanagara Empire became a bulwark against Islamic invaders in South India. The city was a thriving center of trade, attracting merchants from Persia, Portugal, and other nations.\n\nThe ruins of Hampi spread over 26 square kilometers and include stunning architectural marvels: the Virupaksha Temple (still an active place of worship), the Vittala Temple with its iconic stone chariot and musical pillars, the Lotus Mahal, the Elephant Stables, and the massive Ugra Narasimha sculpture.\n\nThe city fell in 1565 after the Battle of Talikota, when a coalition of Deccan sultanates defeated the Vijayanagara army and sacked the capital over several months. Today, the ruins stand as a haunting reminder of a glorious past and were designated a UNESCO World Heritage Site in 1986.",
    imageURL:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Hampi_vibread.jpg/800px-Hampi_viread.jpg",
    videoURL: "",
  },
  {
    title: "Japanese Cherry Blossom (Hanami)",
    shortDescription:
      "The centuries-old Japanese tradition of gathering to appreciate the fleeting beauty of cherry blossoms.",
    detailedDescription:
      "Hanami (花見), literally meaning 'flower viewing,' is the Japanese traditional custom of enjoying the transient beauty of cherry blossoms (sakura). The practice dates back over a thousand years and remains one of Japan's most beloved cultural traditions.\n\nThe custom is said to have started during the Nara period (710–794) when the Japanese aristocracy would admire ume (plum) blossoms. By the Heian period (794–1185), sakura had become the preferred flower, and the word 'hanami' became synonymous with cherry blossom viewing.\n\nCherry blossom season (sakura season) typically begins in late March in southern Japan and progresses northward through April. The Japanese Meteorological Agency tracks the 'sakura front' (sakura zensen) as it moves across the country.\n\nDuring hanami, people gather under blooming cherry trees for picnics with food, drinks, and songs. The gatherings range from small family outings to large corporate parties. Famous hanami spots include Ueno Park and the Meguro River in Tokyo, Maruyama Park in Kyoto, and Yoshino Mountain in Nara.\n\nSakura carries deep philosophical meaning in Japanese culture, representing the ephemeral nature of life (mono no aware) — a reminder to appreciate beauty in the moment, as the blossoms last only about two weeks.",
    imageURL:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Yoshino_Cherry_Tree_in_bloom.jpg/800px-Yoshino_Cherry_Tree_in_bloom.jpg",
    videoURL: "",
  },
  {
    title: "Día de los Muertos",
    shortDescription:
      "Mexico's vibrant celebration honoring deceased loved ones with altars, marigolds, and joyful remembrance.",
    detailedDescription:
      "Día de los Muertos (Day of the Dead) is a Mexican holiday celebrated on November 1st and 2nd, honoring deceased family members and friends. Far from being a mournful occasion, it is a colorful and joyful celebration of life and death.\n\nThe tradition blends indigenous Aztec rituals — which date back over 3,000 years — with Catholic All Saints' and All Souls' Day traditions brought by Spanish colonizers. The Aztecs believed that death was merely a transition to another realm, and the dead would be insulted by mourning.\n\nFamilies create elaborate altars (ofrendas) decorated with marigolds (cempasúchil), candles, photographs of the deceased, and their favorite foods and beverages. Sugar skulls (calaveras de azúcar), papel picado (perforated paper), and pan de muerto (bread of the dead) are iconic symbols.\n\nThe holiday gained international recognition when UNESCO designated it an Intangible Cultural Heritage of Humanity in 2008. Communities gather in cemeteries to clean and decorate graves, play music, and share stories about the departed.\n\nMajor celebrations take place in Mixquic (near Mexico City), Oaxaca, Pátzcuaro, and Janitzio. Each region adds its own unique customs, making the holiday a rich tapestry of Mexican cultural identity.",
    imageURL:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Day_of_the_Dead_altar.jpg/800px-Day_of_the_Dead_altar.jpg",
    videoURL: "",
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅  Connected to MongoDB for seeding");

    // Clear existing cards
    await Card.deleteMany({});
    console.log("🗑️   Cleared existing cards");

    // Insert demo cards
    const inserted = await Card.insertMany(DEMO_CARDS);
    console.log(`🌱  Seeded ${inserted.length} demo cards:`);
    inserted.forEach((card) => console.log(`    • ${card.title}`));

    await mongoose.connection.close();
    console.log("\n✅  Seeding complete. Database connection closed.");
    process.exit(0);
  } catch (err) {
    console.error("❌  Seed error:", err.message);
    process.exit(1);
  }
}

seed();
