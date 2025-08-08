// backend/routes/homeRoutes.js

const express = require('express');
const router = express.Router();

// @route   GET /api/home
// @desc    Get welcome message
router.get('/', (req, res) => {
  res.json({
    title: "Welcome to UrbanEase",
    subtitle: "Book trusted professionals for home services",
  });
});

module.exports = router;
