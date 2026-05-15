const mongoose = require('mongoose');

const residentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  room: { type: String, required: true },
  roomType: { type: String, default: '1BHK' },
  floor: { type: String, default: 'Ground Floor' },
  photo: { type: String, default: 'https://i.pravatar.cc/150' }, // Default photo
  aadharCardUrl: { type: String }, // Store URL or path to Aadhar card
  status: { type: String, enum: ['Paid', 'Pending'], default: 'Paid' },
  dueAmount: { type: Number, default: 0 },
  dueDate: { type: String },
  monthlyRent: { type: Number, default: 5000 },
  joinedAt: { type: Date, default: Date.now },
  guardianName: { type: String },
  guardianPhone: { type: String }
});

module.exports = mongoose.model('Resident', residentSchema);
