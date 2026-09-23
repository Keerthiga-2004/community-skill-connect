const express = require('express');
const router = express.Router();
const Issue = require('../models/Issue');
const { protect } = require('../middleware/auth');

// POST /api/issues — any logged-in user (user or provider) can report an issue
router.post('/', protect, async (req, res) => {
  try {
    const { type, description, priority } = req.body;
    if (!type || !description) return res.status(400).json({ message: 'Type and description required' });
    const issue = await Issue.create({
      user: req.user._id,
      userName: req.user.name,
      type,
      description,
      priority: priority || 'medium',
    });
    res.status(201).json({ issue, message: 'Issue reported successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/issues/my — a user can see their own reported issues
router.get('/my', protect, async (req, res) => {
  try {
    const issues = await Issue.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ issues });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
