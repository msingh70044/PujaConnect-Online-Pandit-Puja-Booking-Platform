const express = require('express');
const { authMiddleware, authorizeRoles } = require('../middleware/auth');
const Pandit = require('../models/Pandit');
const Ritual = require('../models/Ritual');

const router = express.Router();

router.get('/', async (req, res) => {
  const query = {};
  if (req.query.location) query.location = req.query.location;
  if (req.query.language) query.languages = req.query.language;
  if (req.query.ritualId) query.supportedRituals = req.query.ritualId;

  try {
    const pandits = await Pandit.find(query).populate('user', 'name email').populate('supportedRituals');
    res.json(pandits);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch pandits' });
  }
});

router.post('/', authMiddleware, authorizeRoles('pandit'), async (req, res) => {
  const { bio, experienceYears, location, languages, supportedRituals, basePrice, availability } = req.body;

  try {
    const existing = await Pandit.findOne({ user: req.user.id });
    if (existing) {
      existing.bio = bio || existing.bio;
      existing.experienceYears = experienceYears || existing.experienceYears;
      existing.location = location || existing.location;
      existing.languages = languages || existing.languages;
      existing.supportedRituals = supportedRituals || existing.supportedRituals;
      existing.basePrice = basePrice || existing.basePrice;
      existing.availability = availability || existing.availability;
      await existing.save();
      return res.json(existing);
    }

    const pandit = new Pandit({
      user: req.user.id,
      bio,
      experienceYears,
      location,
      languages,
      supportedRituals,
      basePrice,
      availability
    });

    await pandit.save();
    res.status(201).json(pandit);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create or update pandit profile' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const pandit = await Pandit.findById(req.params.id).populate('user', 'name email').populate('supportedRituals');
    if (!pandit) {
      return res.status(404).json({ error: 'Pandit not found' });
    }
    res.json(pandit);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch pandit profile' });
  }
});

module.exports = router;
