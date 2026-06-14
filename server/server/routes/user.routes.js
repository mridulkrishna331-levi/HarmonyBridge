// server/routes/user.routes.js
const express = require("express");
const router = express.Router();
const {
  getProfile,
  updateProfile,
  followUser,
  searchUsers,
} = require("../controllers/user.controller");
const { protect } = require("../middleware/auth.middleware");

router.get("/", searchUsers);                          // GET /api/users?instrument=guitar
router.get("/:id", getProfile);                        // GET /api/users/:id
router.put("/:id", protect, updateProfile);            // PUT /api/users/:id
router.post("/:id/follow", protect, followUser);       // POST /api/users/:id/follow

module.exports = router;
