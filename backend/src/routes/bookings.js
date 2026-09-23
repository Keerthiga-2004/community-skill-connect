const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Skill = require('../models/Skill');
const { protect, providerOrAdmin, adminOnly } = require('../middleware/auth');

// POST /api/bookings
router.post('/', protect, async (req, res) => {
  try {
    const { skillId, date, time, address, payment, emergency } = req.body;
    if (!skillId || !date || !time || !address || !payment) {
      return res.status(400).json({ message: 'All fields required' });
    }
    const skill = await Skill.findById(skillId);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });

    const booking = await Booking.create({
      user: req.user._id,
      userName: req.user.name,
      userAvatar: req.user.avatar,
      skill: skill._id,
      skillName: skill.skillName,
      provider: skill.provider,
      providerName: skill.providerName,
      date, time, address, payment,
      emergency: !!emergency,
      amount: skill.price,
    });
    res.status(201).json({ booking, message: 'Booking created successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/bookings/my — user's own bookings
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/bookings/requests — provider's incoming bookings
router.get('/requests', protect, providerOrAdmin, async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { provider: req.user._id };
    const bookings = await Booking.find(filter).sort({ emergency: -1, createdAt: -1 });
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/bookings — admin: all bookings
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find({}).sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PATCH /api/bookings/:id/status
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['accepted', 'rejected', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) return res.status(400).json({ message: 'Invalid status' });

    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // Provider can accept/reject, user can cancel
    const isProvider = booking.provider.toString() === req.user._id.toString();
    const isUser = booking.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isProvider && !isUser && !isAdmin) return res.status(403).json({ message: 'Not authorized' });

    booking.status = status;
    await booking.save();
    res.json({ booking, message: `Booking ${status}` });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
