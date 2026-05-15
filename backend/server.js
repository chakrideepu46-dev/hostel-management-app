const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'HostelFlow Backend is running' });
});

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/hostelflow')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Models
const Resident = require('./models/Resident');

// --- Resident Routes ---
app.get('/api/residents', async (req, res) => {
  try {
    const residents = await Resident.find().sort({ joinedAt: -1 });
    res.json(residents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/residents', async (req, res) => {
  try {
    const newResident = new Resident(req.body);
    const savedResident = await newResident.save();
    res.status(201).json(savedResident);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
