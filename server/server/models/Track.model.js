// server/models/Track.model.js
// Stores uploaded audio clips and their AI-analyzed metadata

const mongoose = require("mongoose");

const trackSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    filePath: {
      type: String, // path to the stored audio file
      required: true,
    },
    duration: {
      type: Number, // seconds
      default: null,
    },
    // AI analysis tags (simulated; replace with real Librosa/Essentia integration)
    analysis: {
      bpm: { type: Number, default: null },
      harmonicKey: { type: String, default: null },  // e.g. "E-Minor"
      complexity: { type: String, enum: ["low", "medium", "high"], default: null },
      analyzed: { type: Boolean, default: false },
    },
    // Users who liked this track
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Track", trackSchema);
