const express = require('express');
const Ritual = require('../models/Ritual');
const { authMiddleware, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const rituals = await Ritual.find();
    res.json(rituals);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch rituals' });
  }
});

router.post('/', authMiddleware, authorizeRoles('admin'), async (req, res) => {
  try {
    const ritual = new Ritual(req.body);
    await ritual.save();
    res.status(201).json(ritual);
  } catch (error) {
    res.status(500).json({ error: 'Could not create ritual' });
  }
});

module.exports = router;
