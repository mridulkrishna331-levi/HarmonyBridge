// server/controllers/quest.controller.js
// Create, browse, and join Jam Quests

const Quest = require("../models/Quest.model");

// ── GET /api/quests ───────────────────────────────────
const getQuests = async (req, res) => {
  try {
    const { status, genre, difficulty } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (genre) filter.genre = genre;
    if (difficulty) filter.difficulty = difficulty;

    const quests = await Quest.find(filter)
      .populate("creator", "name avatar instrument")
      .populate("participants", "name avatar")
      .sort({ createdAt: -1 });

    res.json(quests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── POST /api/quests ──────────────────────────────────
const createQuest = async (req, res) => {
  try {
    const { title, description, genre, targetBPM, difficulty, deadline } = req.body;

    const quest = await Quest.create({
      title,
      description,
      genre,
      targetBPM,
      difficulty,
      deadline,
      creator: req.user._id,
    });

    res.status(201).json(quest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── POST /api/quests/:id/join ─────────────────────────
const joinQuest = async (req, res) => {
  try {
    const quest = await Quest.findById(req.params.id);
    if (!quest) return res.status(404).json({ message: "Quest not found" });
    if (quest.status !== "open") {
      return res.status(400).json({ message: "Quest is no longer open" });
    }

    const alreadyJoined = quest.participants.includes(req.user._id);
    if (alreadyJoined) {
      return res.status(400).json({ message: "Already joined this quest" });
    }

    quest.participants.push(req.user._id);
    await quest.save();

    res.json({ message: "Joined quest!", quest });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getQuests, createQuest, joinQuest };
