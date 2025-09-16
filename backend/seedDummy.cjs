// filename: seedDummy.cjs

const mongoose = require('./db.cjs');
const Farmer = require('./models/Farmer.cjs');
const Product = require('./models/Product.cjs');

const seedDummyData = async () => {
  try {
    console.log('Starting to seed dummy data...');

    // First, create a test farmer if not exists
    let farmer = await Farmer.findOne({ email: 'testfarmer@example.com' });
    if (!farmer) {
      farmer = await Farmer.create({
        name: 'Test Farmer',
        email: 'testfarmer@example.com',
        password: 'test123',
        phone: '9876543210',
        address: 'Test Farm, Test Village',
        region: 'North',
        state: 'Punjab',
        userType: 'FARMER',
        isVerified: true
      });
      console.log('Created test farmer:', farmer._id);
    }

    // Clear existing products for this farmer
    await Product.deleteMany({ farmer: farmer._id });
    console.log('Cleared existing products');

    // Create test products
    const testProducts = [
      {
        name: 'Organic Tomatoes',
        description: 'Fresh, organic tomatoes grown using sustainable farming practices',
        price: 120,
        quantity: 50,
        category: 'Vegetables',
        images: ['https://images.unsplash.com/photo-1518977676601-b53f82aba655'],
        location: 'Punjab',
        farmer: farmer._id
      },
      {
        name: 'Basmati Rice',
        description: 'Premium quality basmati rice, perfect for daily consumption',
        price: 80,
        quantity: 100,
        category: 'Grains',
        images: ['https://images.unsplash.com/photo-1601050690597-df0568f70950'],
        location: 'Haryana',
        farmer: farmer._id
      },
      {
        name: 'Fresh Mangoes',
        description: 'Sweet and juicy Alphonso mangoes, hand-picked at peak ripeness',
        price: 200,
        quantity: 30,
        category: 'Fruits',
        images: ['https://images.unsplash.com/photo-1553279753-068af04e05a1'],
        location: 'Maharashtra',
        farmer: farmer._id
      },
      {
        name: 'Organic Wheat',
        description: 'High-quality organic wheat suitable for making various dishes',
        price: 60,
        quantity: 200,
        category: 'Grains',
        images: ['https://images.unsplash.com/photo-1601050690597-df0568f70950'],
        location: 'Uttar Pradesh',
        farmer: farmer._id
      },
      {
        name: 'Fresh Potatoes',
        description: 'Freshly harvested potatoes, perfect for all your cooking needs',
        price: 40,
        quantity: 150,
        category: 'Vegetables',
        images: ['https://images.unsplash.com/photo-1518977676601-b53f82aba655'],
        location: 'Punjab',
        farmer: farmer._id
      }
    ];

    const createdProducts = await Product.insertMany(testProducts);
    console.log('Created products:', createdProducts.length);

    console.log('Dummy data seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding dummy data:', error);
    process.exit(1);
  }
};

seedDummyData();
