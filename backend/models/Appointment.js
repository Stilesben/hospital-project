
const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
	patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
	doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
	datetime: { type: Date, required: true },
	status: { type: String, enum: ['booked', 'completed', 'cancelled'], default: 'booked' },
	notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
