const mongoose = require('mongoose');

const ritualSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  durationMinutes: Number,
  requiredMaterials: [String],
  priceRange: String,
  locationType: { type: String, enum: ['Home', 'Temple', 'Both'], default: 'Both' }
});

module.exports = mongoose.model('Ritual', ritualSchema);
