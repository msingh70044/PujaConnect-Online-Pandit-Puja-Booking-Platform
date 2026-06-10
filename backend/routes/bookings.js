const express = require('express');
const { authMiddleware, authorizeRoles } = require('../middleware/auth');
const Booking = require('../models/Booking');
const Pandit = require('../models/Pandit');

const router = express.Router();

router.post('/', authMiddleware, authorizeRoles('user'), async (req, res) => {
  const { panditId, ritualId, date, timeSlot, location } = req.body;

  try {
    const pandit = await Pandit.findById(panditId);
    if (!pandit) {
      return res.status(404).json({ error: 'Pandit not found' });
    }

    const existing = await Booking.findOne({ pandit: panditId, date, timeSlot, status: { $in: ['pending', 'confirmed'] } });
    if (existing) {
      return res.status(409).json({ error: 'Time slot already reserved' });
    }

    const booking = new Booking({
      user: req.user.id,
      pandit: panditId,
      ritual: ritualId,
      date,
      timeSlot,
      location
    });
    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: 'Booking submission failed' });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const filter = { user: req.user.id };
    if (req.user.role === 'pandit') {
      filter.pandit = req.query.panditId || undefined;
    }
    const bookings = await Booking.find(filter)
      .populate('pandit')
      .populate('ritual')
      .populate('user', 'name email');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Could not load bookings' });
  }
});

router.patch('/:id/status', authMiddleware, authorizeRoles('pandit', 'admin'), async (req, res) => {
  const { status } = req.body;

  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    booking.status = status;
    await booking.save();
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: 'Could not update booking status' });
  }
});

module.exports = router;
