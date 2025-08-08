const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  image: {
    type: String, // URL or relative path
    required: true
  }
});

module.exports = mongoose.model('Service', serviceSchema);
