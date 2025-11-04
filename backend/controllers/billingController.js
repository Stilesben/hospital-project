const Bill = require('../models/Bill');

exports.list = async (req, res) => {
  try {
    const bills = await Bill.find().populate('patient appointment').sort({ createdAt: -1 });
    res.json(bills);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  try {
    const { patient, appointment, service, totalCost, paymentStatus } = req.body;
    if (!patient || !service || totalCost == null) return res.status(400).json({ message: 'Missing fields' });
    const bill = new Bill({ patient, appointment, service, totalCost, paymentStatus });
    await bill.save();
    await bill.populate('patient appointment');
    res.status(201).json(bill);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const bill = await Bill.findByIdAndUpdate(id, req.body, { new: true }).populate('patient appointment');
    if (!bill) return res.status(404).json({ message: 'Not found' });
    res.json(bill);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    const bill = await Bill.findByIdAndDelete(id);
    if (!bill) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
