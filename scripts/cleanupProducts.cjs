const mongoose = require('../backend/db.cjs');
const Product = require('../backend/models/Product.cjs');

async function cleanup() {
  try {
    const result = await Product.deleteMany({ $or: [ { location: { $exists: false } }, { location: null }, { location: '' } ] });
    console.log(`Deleted ${result.deletedCount} products missing location.`);
  } catch (err) {
    console.error('Error during cleanup:', err);
  } finally {
    mongoose.connection.close();
  }
}

cleanup(); 