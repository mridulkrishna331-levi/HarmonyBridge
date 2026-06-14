// server/index.js
// ─────────────────────────────────────────────────────────────────────────────
// Entry point: connects to MongoDB, mounts routes, starts HTTP + Socket.io
// ─────────────────────────────────────────────────────────────────────────────

require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const connectDB = require("./config/db");
const { initSocket } = require("./config/socket");

// ── Route Imports ─────────────────────────────────────
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const trackRoutes = require("./routes/track.routes");
const questRoutes = require("./routes/quest.routes");

// ── App Setup ─────────────────────────────────────────
const app = express();
const server = http.createServer(app);

// Connect database
connectDB();

// Initialize Socket.io (for real-time jam rooms)
initSocket(server);

// ── Middleware ────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use("/uploads", express.static("uploads")); // serve uploaded audio files

// ── Routes ────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tracks", trackRoutes);
app.use("/api/quests", questRoutes);

// ── Health Check ──────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "HarmonyBridge API is running 🎵" });
});

// ── 404 Handler ───────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ── Global Error Handler ──────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || "Internal server error" });
});

// ── Start Server ──────────────────────────────────────
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🎵 HarmonyBridge server running on port ${PORT}`);
});
