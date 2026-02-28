// ─── Controller: Cards ───────────────────────────────────────────────────────
const Card = require("../models/Card");
const asyncHandler = require("../utils/asyncHandler");

/**
 * @route   GET /api/cards
 * @desc    Fetch all cards
 */
const getAllCards = asyncHandler(async (req, res) => {
  const cards = await Card.find().sort({ createdAt: -1 });
  res.json({ success: true, count: cards.length, data: cards });
});

/**
 * @route   GET /api/cards/:id
 * @desc    Fetch a single card by ID
 */
const getCardById = asyncHandler(async (req, res) => {
  const card = await Card.findById(req.params.id);
  if (!card) {
    return res.status(404).json({ error: "Card not found" });
  }
  res.json({ success: true, data: card });
});

/**
 * @route   POST /api/cards
 * @desc    Create a new card (for admin / seed data)
 */
const createCard = asyncHandler(async (req, res) => {
  const { title, shortDescription, detailedDescription, imageURL, videoURL } =
    req.body;

  const card = await Card.create({
    title,
    shortDescription,
    detailedDescription,
    imageURL,
    videoURL,
  });

  res.status(201).json({ success: true, data: card });
});

module.exports = { getAllCards, getCardById, createCard };
