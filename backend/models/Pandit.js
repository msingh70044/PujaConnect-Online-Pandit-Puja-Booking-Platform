const mongoose = require('mongoose');

const panditSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bio: String,
  experienceYears: Number,
  location: String,
  languages: [String],
  supportedRituals: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Ritual' }],
  basePrice: Number,
  availability: [{ date: String, slots: [String] }],
  verified: { type: Boolean, default: false },
  rating: { type: Number, default: 0 }
});

module.exports = mongoose.model('Pandit', panditSchema);
