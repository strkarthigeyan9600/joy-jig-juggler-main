// ─── Config: MongoDB connection ──────────────────────────────────────────────
const mongoose = require("mongoose");

let isConnected = false;

/**
 * Connect to MongoDB using the URI from environment variables.
 * If the connection fails the server keeps running — chat and AI routes
 * still work, but database-backed features (cards, chat history) are
 * unavailable until MongoDB comes online.
 */
const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn(
      "⚠️  MONGODB_URI is not set — skipping database connection.\n" +
        "   Cards and chat-history features will be unavailable."
    );
    return;
  }

  try {
    const conn = await mongoose.connect(uri);
    isConnected = true;
    console.log(`✅  MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.warn(
      `⚠️  MongoDB connection failed: ${err.message}\n` +
        "   The server will continue without a database.\n" +
        "   Chat & AI endpoints still work; cards & history are unavailable."
    );
  }
};

/**
 * Returns true when Mongoose has an active connection to MongoDB.
 */
const getConnectionStatus = () => isConnected;

module.exports = connectDB;
module.exports.getConnectionStatus = getConnectionStatus;
