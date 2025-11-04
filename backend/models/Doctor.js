
const mongoose = require('mongoose');

const workingHourSchema = new mongoose.Schema({
	day: { type: String },
	from: { type: String }, // e.g., "09:00"
	to: { type: String }
});

const doctorSchema = new mongoose.Schema({
	name: { type: String, required: true },
	speciality: { type: String },
	contact: { type: String },
	department: { type: String },
	workingHours: [workingHourSchema]
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
