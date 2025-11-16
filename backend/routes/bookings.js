const express = require('express');
const Booking = require('../models/Booking');
const Listing = require('../models/Listing');
const auth = require('../middleware/auth');
const router = express.Router();

// create booking (no payment logic here; frontend calls stripe separately)
router.post('/', auth, async (req, res) => {
  try {
    const { listing: listingId, startDate, endDate, totalPrice } = req.body;
    // naive overlap check
    const existing = await Booking.findOne({
      listing: listingId,
      status: 'active',
      $or: [
        { startDate: { $lte: new Date(endDate) }, endDate: { $gte: new Date(startDate) } }
      ]
    });
    if (existing) return res.status(400).json({ message: 'Listing already booked for these dates' });
    const booking = await Booking.create({
      listing: listingId,
      user: req.user._id,
      startDate,
      endDate,
      totalPrice,
      paid: false
    });
    res.json(booking);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// get bookings for user
router.get('/', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('listing');
    res.json(bookings);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// cancel booking
router.post('/:id/cancel', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Not found' });
    if (String(booking.user) !== String(req.user._id)) return res.status(403).json({ message: 'Not allowed' });
    booking.status = 'cancelled';
    await booking.save();
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
