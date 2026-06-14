// server/routes/quest.routes.js
const express = require("express");
const router = express.Router();
const { getQuests, createQuest, joinQuest } = require("../controllers/quest.controller");
const { protect } = require("../middleware/auth.middleware");

router.get("/", getQuests);                        // GET /api/quests
router.post("/", protect, createQuest);            // POST /api/quests
router.post("/:id/join", protect, joinQuest);      // POST /api/quests/:id/join

module.exports = router;
