// ─── Routes: Cards ───────────────────────────────────────────────────────────
const express = require("express");
const router = express.Router();
const { getAllCards, getCardById, createCard } = require("../controllers/cardController");
const { validateObjectId, requireBodyFields } = require("../middleware/validator");

// GET  /api/cards       – fetch all cards
router.get("/", getAllCards);

// GET  /api/cards/:id   – fetch single card by ID
router.get("/:id", validateObjectId, getCardById);

// POST /api/cards       – create a new card (admin / seed)
router.post(
  "/",
  requireBodyFields(["title", "shortDescription", "detailedDescription"]),
  createCard
);

module.exports = router;
