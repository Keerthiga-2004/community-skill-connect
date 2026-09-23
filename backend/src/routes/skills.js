const express = require('express');
const router = express.Router();
const Skill = require('../models/Skill');
const { protect, providerOrAdmin, adminOnly } = require('../middleware/auth');

// GET /api/skills — list all active skills (with search/filter)
router.get('/', async (req, res) => {
  try {
    const { q, category, emergency } = req.query;
    const filter = { isActive: true };
    if (category && category !== 'all') filter.category = category.toLowerCase().replace(' ', '-');
    if (emergency === 'true') filter.emergency = true;
    if (q) {
      filter.$or = [
        { skillName: { $regex: q, $options: 'i' } },
        { providerName: { $regex: q, $options: 'i' } },
        { location: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
      ];
    }
    const skills = await Skill.find(filter).sort({ rating: -1, createdAt: -1 });
    res.json({ skills });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/skills/my — provider's own skills
router.get('/my', protect, providerOrAdmin, async (req, res) => {
  try {
    const skills = await Skill.find({ provider: req.user._id }).sort({ createdAt: -1 });
    res.json({ skills });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/skills/:id
router.get('/:id', async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    res.json({ skill });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/skills — create skill (provider)
router.post('/', protect, providerOrAdmin, async (req, res) => {
  try {
    const { skillName, category, price, description, location, availability, image, emergency } = req.body;
    if (!skillName || !category || !price || !location) {
      return res.status(400).json({ message: 'skillName, category, price and location are required' });
    }
    const sampleImages = {
      plumber: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=500&h=300&fit=crop',
      tutor: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=500&h=300&fit=crop',
      baker: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&h=300&fit=crop',
      electrician: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&h=300&fit=crop',
      carpenter: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500&h=300&fit=crop',
      cleaner: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&h=300&fit=crop',
    };
    const skill = await Skill.create({
      skillName, category, price: parseInt(price), description, location, availability,
      image: image || sampleImages[category] || sampleImages.cleaner,
      emergency: !!emergency,
      provider: req.user._id,
      providerName: req.user.name,
    });
    res.status(201).json({ skill, message: 'Skill created successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PUT /api/skills/:id — update skill
router.put('/:id', protect, providerOrAdmin, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    if (skill.provider.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    const updated = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ skill: updated, message: 'Skill updated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE /api/skills/:id
router.delete('/:id', protect, providerOrAdmin, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    if (skill.provider.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await skill.deleteOne();
    res.json({ message: 'Skill deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/skills/:id/reviews
router.post('/:id/reviews', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    if (!rating || !comment) return res.status(400).json({ message: 'Rating and comment required' });
    const skill = await Skill.findById(req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    skill.reviewsList.push({ user: req.user._id, userName: req.user.name, rating: parseInt(rating), comment });
    skill.updateRating();
    await skill.save();
    res.status(201).json({ skill, message: 'Review added' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
