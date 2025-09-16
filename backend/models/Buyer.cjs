const mongoose = require('../db.cjs');

const buyerSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  address: String,
  region: String,
  state: String,
  userType: { type: String, default: 'BUYER' },
  language: { type: String, default: 'en' },
  isVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  password: { type: String, required: true },
});

module.exports = mongoose.model('Buyer', buyerSchema); 