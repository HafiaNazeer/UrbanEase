// backend/routes/service.js
const express = require('express');
const router = express.Router();

// Example route
router.get('/', (req, res) => {
  res.send('Service route working!');
});

module.exports = router;
