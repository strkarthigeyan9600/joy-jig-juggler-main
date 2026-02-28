// ─── Model: Card ─────────────────────────────────────────────────────────────
const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Card title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    shortDescription: {
      type: String,
      required: [true, "Short description is required"],
      trim: true,
      maxlength: [500, "Short description cannot exceed 500 characters"],
    },
    detailedDescription: {
      type: String,
      required: [true, "Detailed description is required"],
      trim: true,
    },
    imageURL: {
      type: String,
      trim: true,
      default: "",
    },
    videoURL: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

module.exports = mongoose.model("Card", cardSchema);
