const express = require('express');
const Listing = require('../models/Listing');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const data = { ...req.body, host: req.user._id };
    const listing = await Listing.create(data);
    res.json(listing);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/', async (req, res) => {
  try {
    const listings = await Listing.find().populate('host', 'name email');
    res.json(listings);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate('host', 'name email');
    if (!listing) return res.status(404).json({ message: 'Not found' });
    res.json(listing);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
