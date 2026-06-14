// server/routes/track.routes.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const { uploadTrack, getMatches, getUserTracks } = require("../controllers/track.controller");
const { protect } = require("../middleware/auth.middleware");

// ── Multer Storage Config ─────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // make sure this folder exists
  },
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, unique + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = [".mp3", ".wav", ".ogg", ".m4a"];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error("Only audio files are allowed (.mp3, .wav, .ogg, .m4a)"));
  }
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 20 * 1024 * 1024 } }); // 20MB max

// ── Routes ────────────────────────────────────────────
router.post("/upload", protect, upload.single("audio"), uploadTrack);  // POST /api/tracks/upload
router.get("/matches/:userId", protect, getMatches);                    // GET /api/tracks/matches/:userId
router.get("/user/:userId", getUserTracks);                             // GET /api/tracks/user/:userId

module.exports = router;
