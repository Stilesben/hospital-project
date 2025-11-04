
const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
	name: { type: String, required: true },
	age: { type: Number },
	gender: { type: String, enum: ['male', 'female', 'other'] },
	phone: { type: String },
	address: { type: String },
	medicalHistory: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
