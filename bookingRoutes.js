// backend/routes/bookingRoutes.js

const express = require('express');
const router = express.Router();

const Booking = require('../models/Booking');

// @route   POST /api/bookings
// @desc    Create a new booking
router.post('/', async (req, res) => {
  const { service, address, datetime, user } = req.body;

  try {
    const newBooking = new Booking({
      service,
      address,
      datetime,
      user, // optional, if user login is implemented
    });

    const savedBooking = await newBooking.save();
    res.status(201).json(savedBooking);
  } catch (error) {
    res.status(500).json({ message: 'Booking failed', error });
  }
});

module.exports = router;
