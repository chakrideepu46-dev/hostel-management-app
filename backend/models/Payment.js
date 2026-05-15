const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  residentName: { type: String, required: true },
  room: { type: String, required: true },
  amount: { type: Number, required: true },
  month: { type: String, required: true },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ['Paid', 'Pending', 'Overdue'], default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', paymentSchema);
