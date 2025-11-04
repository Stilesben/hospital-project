const Appointment = require('../models/Appointment');

// Prevent overlapping appointments for the same doctor
async function hasConflict(doctorId, datetime, excludeId = null) {
  const start = new Date(datetime);
  const end = new Date(datetime);
  // for simplicity assume 30-minute slots
  start.setMinutes(start.getMinutes() - 29);
  end.setMinutes(end.getMinutes() + 29);

  const q = { doctor: doctorId, datetime: { $gte: start, $lte: end } };
  if (excludeId) q._id = { $ne: excludeId };
  const conflict = await Appointment.findOne(q);
  return !!conflict;
}

exports.list = async (req, res) => {
  try {
    const appts = await Appointment.find().populate('patient doctor').sort({ datetime: 1 });
    res.json(appts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  try {
    const { patient, doctor, datetime, notes } = req.body;
    if (!patient || !doctor || !datetime) return res.status(400).json({ message: 'Missing fields' });

    if (await hasConflict(doctor, datetime)) return res.status(400).json({ message: 'Doctor has another appointment at that time' });

    const appt = new Appointment({ patient, doctor, datetime, notes });
    await appt.save();
    await appt.populate('patient doctor');
    res.status(201).json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { datetime, doctor } = req.body;
    if (doctor && datetime) {
      if (await hasConflict(doctor, datetime, id)) return res.status(400).json({ message: 'Doctor has another appointment at that time' });
    }
    const appt = await Appointment.findByIdAndUpdate(id, req.body, { new: true }).populate('patient doctor');
    if (!appt) return res.status(404).json({ message: 'Not found' });
    res.json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    const appt = await Appointment.findByIdAndDelete(id);
    if (!appt) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
