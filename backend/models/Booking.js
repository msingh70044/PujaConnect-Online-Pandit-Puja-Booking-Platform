const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  pandit: { type: mongoose.Schema.Types.ObjectId, ref: 'Pandit', required: true },
  ritual: { type: mongoose.Schema.Types.ObjectId, ref: 'Ritual', required: true },
  date: { type: String, required: true },
  timeSlot: { type: String, required: true },
  location: String,
  status: { type: String, enum: ['pending', 'confirmed', 'rejected', 'cancelled'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
