const express = require('express');
const router = express.Router();
const ServiceProvider = require('../models/ServiceProvider');
const User = require('../models/User');

// 📍 Location-based service search
router.get('/search', async (req, res) => {
  const { location } = req.query;
  const users = await User.find({ location, role: 'provider' });
  const providerIds = users.map(u => u._id);
  const providers = await ServiceProvider.find({ userId: { $in: providerIds } }).populate('userId');
  res.json(providers);
});

// 📝 Booking service (you’ll need a booking model for full flow)
router.post('/book', async (req, res) => {
  // Add booking logic here
  res.send('Booking created');
});

module.exports = router;