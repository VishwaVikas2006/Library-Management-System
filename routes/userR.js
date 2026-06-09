const express = require("express");
const router = express.Router();

const User = require("../models/User");

// Add User
router.post("/", async (req, res) => {
  try {
    const { memberId, name, phone } = req.body;

    if (!memberId || !name || !phone) {
      return res.status(400).json({ message: "Member ID, name, and phone are required." });
    }

    const user = await User.create({ memberId, name, phone });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// View Users
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;