// server/controllers/track.controller.js
// Upload audio, run (simulated) AI analysis, find jam matches

const Track = require("../models/Track.model");
const User = require("../models/User.model");

// ── POST /api/tracks/upload ───────────────────────────
// Multer middleware (defined in routes) stores the file first
const uploadTrack = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No audio file uploaded" });
    }

    const { title } = req.body;

    // ── Simulated AI Analysis ─────────────────────────
    // In production, call your Python FastAPI + Librosa microservice here.
    // e.g. POST http://ai-service:8000/analyze  { filePath: req.file.path }
    const fakeAnalysis = {
      bpm: Math.floor(Math.random() * 80) + 60,        // 60–140 BPM
      harmonicKey: ["C-Major", "E-Minor", "G-Major", "A-Minor"][
        Math.floor(Math.random() * 4)
      ],
      complexity: ["low", "medium", "high"][Math.floor(Math.random() * 3)],
      analyzed: true,
    };
    // ─────────────────────────────────────────────────

    const track = await Track.create({
      owner: req.user._id,
      title: title || req.file.originalname,
      filePath: req.file.path,
      analysis: fakeAnalysis,
    });

    // Update user's musicStats with latest analysis
    await User.findByIdAndUpdate(req.user._id, {
      musicStats: {
        bpm: fakeAnalysis.bpm,
        harmonicKey: fakeAnalysis.harmonicKey,
        complexity: fakeAnalysis.complexity,
      },
    });

    res.status(201).json({ track, analysis: fakeAnalysis });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/tracks/matches/:userId ──────────────────
// Returns musicians who complement the given user's skill profile
const getMatches = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Matching logic:
    // 1. Different instrument (complementary, not competing)
    // 2. Same or adjacent skill level
    // 3. Exclude self
    const adjacentLevels = {
      beginner: ["beginner", "intermediate"],
      intermediate: ["beginner", "intermediate", "advanced"],
      advanced: ["intermediate", "advanced", "professional"],
      professional: ["advanced", "professional"],
    };

    const matches = await User.find({
      _id: { $ne: user._id },
      instrument: { $ne: user.instrument },
      skillLevel: { $in: adjacentLevels[user.skillLevel] || ["intermediate"] },
    })
      .select("name avatar instrument skillLevel musicStats bio")
      .limit(10);

    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/tracks/user/:userId ──────────────────────
const getUserTracks = async (req, res) => {
  try {
    const tracks = await Track.find({ owner: req.params.userId }).sort({
      createdAt: -1,
    });
    res.json(tracks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadTrack, getMatches, getUserTracks };
