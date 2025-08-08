const mongoose = require('mongoose');

const ServiceProviderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  servicesOffered: [String],
  bio: String,
  rating: Number
});

module.exports = mongoose.model('ServiceProvider', ServiceProviderSchema);