const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

const skillSchema = new mongoose.Schema({
  skillName: { type: String, required: true, trim: true },
  category: { type: String, required: true, lowercase: true },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  providerName: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  availability: { type: String, default: '' },
  emergency: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  rating: { type: Number, default: 5.0 },
  reviewsList: [reviewSchema],
}, { timestamps: true });

// Virtual for review count
skillSchema.virtual('reviews').get(function () {
  return this.reviewsList.length;
});

skillSchema.set('toJSON', { virtuals: true });
skillSchema.set('toObject', { virtuals: true });

// Recalculate rating after review
skillSchema.methods.updateRating = function () {
  if (this.reviewsList.length === 0) { this.rating = 5.0; return; }
  const total = this.reviewsList.reduce((sum, r) => sum + r.rating, 0);
  this.rating = parseFloat((total / this.reviewsList.length).toFixed(1));
};

module.exports = mongoose.model('Skill', skillSchema);
