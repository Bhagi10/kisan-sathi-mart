const mongoose = require('../db.cjs');

const sellerSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  address: String,
  region: String,
  state: String,
  userType: { type: String, default: 'SELLER' },
  language: { type: String, default: 'en' },
  isVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  password: { type: String, required: true },
});

module.exports = mongoose.model('Seller', sellerSchema); 