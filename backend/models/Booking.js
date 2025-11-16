const mongoose = require('mongoose');
const bookingSchema = new mongoose.Schema({
  listing: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  startDate: Date,
  endDate: Date,
  totalPrice: Number,
  status: { type: String, enum: ['active','cancelled','completed'], default: 'active' },
  paid: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = mongoose.model('Booking', bookingSchema);
