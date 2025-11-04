const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  service: { type: String, required: true },
  totalCost: { type: Number, required: true },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'partial'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Bill', billSchema);
