const mongoose = require('mongoose');
const listingSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  location: String,
  images: [String],
  host: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  availableDates: [{ start: Date, end: Date }]
}, { timestamps: true });
module.exports = mongoose.model('Listing', listingSchema);
