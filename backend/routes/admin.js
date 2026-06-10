const express = require('express');
const { authMiddleware, authorizeRoles } = require('../middleware/auth');
const Pandit = require('../models/Pandit');
const Ritual = require('../models/Ritual');

const router = express.Router();

router.get('/pandits', authMiddleware, authorizeRoles('admin'), async (req, res) => {
  try {
    const pandits = await Pandit.find().populate('user', 'name email');
    res.json(pandits);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch pandits' });
  }
});

router.patch('/pandits/:id/verify', authMiddleware, authorizeRoles('admin'), async (req, res) => {
  const { verified } = req.body;

  try {
    const pandit = await Pandit.findById(req.params.id);
    if (!pandit) {
      return res.status(404).json({ error: 'Pandit not found' });
    }
    pandit.verified = verified;
    await pandit.save();
    res.json(pandit);
  } catch (error) {
    res.status(500).json({ error: 'Could not update verification status' });
  }
});

router.post('/rituals', authMiddleware, authorizeRoles('admin'), async (req, res) => {
  try {
    const ritual = new Ritual(req.body);
    await ritual.save();
    res.status(201).json(ritual);
  } catch (error) {
    res.status(500).json({ error: 'Could not create ritual' });
  }
});

module.exports = router;
