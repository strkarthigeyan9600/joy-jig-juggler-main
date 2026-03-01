// ─── server.js – Express application entry point ────────────────────────────
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const connectDB = require("./config/db");
const requestLogger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const { apiLimiter } = require("./middleware/rateLimiter");

// ─── Route imports ───────────────────────────────────────────────────────────
const cardRoutes = require("./routes/cardRoutes");
const chatRoutes = require("./routes/chatRoutes");
const aiRoutes = require("./routes/aiRoutes");
const mapRoutes = require("./routes/mapRoutes");
const storyRoutes = require("./routes/storyRoutes");

// ─── App initialisation ─────────────────────────────────────────────────────
const app = express();
const PORT = process.env.PORT || 3001;

// ─── Connect to MongoDB ─────────────────────────────────────────────────────
connectDB();

// ─── Global middleware ───────────────────────────────────────────────────────
app.use(helmet()); // Security headers
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "x-session-id"],
  })
);
app.use(express.json({ limit: "1mb" })); // Parse JSON bodies
app.use(requestLogger()); // Request logging
app.use("/api", apiLimiter); // Rate limiting on all /api routes

// ─── API routes ──────────────────────────────────────────────────────────────
app.use("/api/cards", cardRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/map", mapRoutes);
app.use("/api/stories", storyRoutes);

// ─── Health check ────────────────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// ─── 404 handler ─────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.originalUrl} not found` });
});

// ─── Centralized error handler (must be last) ────────────────────────────────
app.use(errorHandler);

// ─── Start server ────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀  Backend server running on http://localhost:${PORT}`);
  console.log(`    Environment : ${process.env.NODE_ENV || "development"}`);
  console.log(`    Frontend URL: ${process.env.FRONTEND_URL || "*"}\n`);
});

module.exports = app; // for testing
