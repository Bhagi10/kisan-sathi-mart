const mongoose = require('../db.cjs');

const orderSchema = new mongoose.Schema({
  products: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: Number,
    price: Number,
  }],
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'Buyer' },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'Seller' },
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  totalAmount: Number,
  shippingAddress: String,
  status: { type: String, enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Order', orderSchema); 