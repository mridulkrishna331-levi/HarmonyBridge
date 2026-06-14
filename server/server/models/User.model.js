// server/models/User.model.js
// Represents a musician on HarmonyBridge

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false, // never returned in queries by default
    },
    avatar: {
      type: String,
      default: "",
    },
    // Musician-specific profile
    instrument: {
      type: String,
      enum: ["guitar", "drums", "piano", "bass", "vocals", "violin", "other"],
      default: "other",
    },
    genre: {
      type: [String], // e.g. ["rock", "jazz"]
      default: [],
    },
    skillLevel: {
      type: String,
      enum: ["beginner", "intermediate", "advanced", "professional"],
      default: "beginner",
    },
    bio: {
      type: String,
      maxlength: 300,
      default: "",
    },
    // AI-analyzed music stats (populated after track upload)
    musicStats: {
      bpm: { type: Number, default: null },
      harmonicKey: { type: String, default: null },
      complexity: { type: String, enum: ["low", "medium", "high"], default: "low" },
    },
    // Social
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Method to compare passwords at login
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
