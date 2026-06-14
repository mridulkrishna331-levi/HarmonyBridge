// server/controllers/user.controller.js
// Profile viewing, editing, follow/unfollow

const User = require("../models/User.model");

// ── GET /api/users/:id ────────────────────────────────
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password")
      .populate("followers", "name avatar instrument")
      .populate("following", "name avatar instrument");

    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── PUT /api/users/:id ────────────────────────────────
const updateProfile = async (req, res) => {
  try {
    // Users can only update their own profile
    if (req.params.id !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to edit this profile" });
    }

    const allowed = ["name", "bio", "instrument", "genre", "skillLevel", "avatar"];
    const updates = {};
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).select("-password");

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── POST /api/users/:id/follow ────────────────────────
const followUser = async (req, res) => {
  try {
    const targetId = req.params.id;
    const myId = req.user._id;

    if (targetId === myId.toString()) {
      return res.status(400).json({ message: "You cannot follow yourself" });
    }

    const target = await User.findById(targetId);
    if (!target) return res.status(404).json({ message: "User not found" });

    const alreadyFollowing = target.followers.includes(myId);

    if (alreadyFollowing) {
      // Unfollow
      await User.findByIdAndUpdate(targetId, { $pull: { followers: myId } });
      await User.findByIdAndUpdate(myId, { $pull: { following: targetId } });
      return res.json({ message: "Unfollowed", following: false });
    } else {
      // Follow
      await User.findByIdAndUpdate(targetId, { $addToSet: { followers: myId } });
      await User.findByIdAndUpdate(myId, { $addToSet: { following: targetId } });
      return res.json({ message: "Followed", following: true });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/users — Search/explore musicians ─────────
const searchUsers = async (req, res) => {
  try {
    const { instrument, skillLevel, genre, q } = req.query;
    const filter = {};

    if (instrument) filter.instrument = instrument;
    if (skillLevel) filter.skillLevel = skillLevel;
    if (genre) filter.genre = { $in: [genre] };
    if (q) filter.name = { $regex: q, $options: "i" };

    const users = await User.find(filter)
      .select("name avatar instrument skillLevel musicStats bio")
      .limit(20);

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProfile, updateProfile, followUser, searchUsers };
