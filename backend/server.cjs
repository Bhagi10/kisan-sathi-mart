const express = require('express');
const cors = require('cors');
const mongoose = require('./db.cjs');
const Buyer = require('./models/Buyer.cjs');
const Seller = require('./models/Seller.cjs');
const Farmer = require('./models/Farmer.cjs');
const Product = require('./models/Product.cjs');
const Order = require('./models/Order.cjs');
const Cart = require('./models/Cart.cjs');
const ForumPost = require('./models/ForumPost.cjs');
const axios = require('axios');

const app = express();

require("dotenv").config();
const GROQ_API_KEY = process.env.GROQ_API_KEY;



// Enable CORS for all routes
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:8080'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Log all requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  console.log('Headers:', req.headers);
  console.log('Body:', req.body);
  next();
});

// Sign In Route
app.post('/api/auth/signin', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    console.log('Sign in request:', req.body);

    let Model;
    if (role === 'customer') Model = Buyer;
    else if (role === 'seller') Model = Seller;
    else if (role === 'farmer') Model = Farmer;
    else {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const user = await Model.findOne({ email });
    console.log('Found user:', user);

    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    // Compare passwords
    if (user.password !== password) {
      console.log('Password mismatch:', {
        provided: password,
        stored: user.password
      });
      return res.status(401).json({ error: 'Invalid password' });
    }

    // Return user data without sensitive information
    const userData = {
      _id: user._id,
      email: user.email,
      username: user.name || user.email.split('@')[0],
      role: role,
      isAuthenticated: true
    };
    // DEBUG: Log the userData being sent
    console.log('DEBUG: Sending userData in sign-in response:', userData);
    res.json(userData);
  } catch (error) {
    console.error('Sign in error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create test user route
app.post('/api/test/create-user', async (req, res) => {
  try {
    const { email, password, role, name } = req.body;
    
    let Model;
    if (role === 'customer') Model = Buyer;
    else if (role === 'seller') Model = Seller;
    else if (role === 'farmer') Model = Farmer;
    else {
      return res.status(400).json({ error: 'Invalid role' });
    }

    // Check if user already exists
    const existingUser = await Model.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Create new user
    const newUser = new Model({
      email,
      password,
      name: name || email.split('@')[0],
      userType: role.toUpperCase()
    });

    await newUser.save();
    res.json({ message: 'Test user created successfully', user: newUser });
  } catch (error) {
    console.error('Error creating test user:', error);
    res.status(500).json({ error: 'Failed to create test user' });
  }
});

// --- Buyer Routes ---
app.post('/api/buyers', async (req, res) => {
  const buyer = new Buyer(req.body);
  await buyer.save();
  res.json(buyer);
});
app.get('/api/buyers', async (req, res) => {
  const buyers = await Buyer.find();
  res.json(buyers);
});

// --- Seller Routes ---
app.post('/api/sellers', async (req, res) => {
  try {
    const { email, name, password, phone, address, region, state, userType, isVerified } = req.body;
    
    // Check if seller already exists
    const existingSeller = await Seller.findOne({ email });
    if (existingSeller) {
      return res.status(400).json({ error: 'Seller already exists' });
    }

    const seller = new Seller({
      email,
      name,
      password,
      phone: phone || '',
      address: address || '',
      region: region || '',
      state: state || '',
      userType: userType || 'SELLER',
      isVerified: isVerified || false
    });

    await seller.save();
    res.status(201).json(seller);
  } catch (error) {
    console.error('Error creating seller:', error);
    res.status(500).json({ error: error.message || 'Failed to create seller' });
  }
});

// Get seller by email
app.get('/api/sellers/email/:email', async (req, res) => {
  try {
    const { email } = req.params;
    console.log('Fetching seller by email:', email);
    
    const seller = await Seller.findOne({ email });
    if (!seller) {
      console.log('Seller not found for email:', email);
      return res.status(404).json({ error: 'Seller not found' });
    }
    
    console.log('Found seller:', seller);
    res.json(seller);
  } catch (error) {
    console.error('Error fetching seller by email:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all sellers
app.get('/api/sellers', async (req, res) => {
  try {
    const sellers = await Seller.find({}, { password: 0 });
    res.json(sellers);
  } catch (error) {
    console.error('Error fetching sellers:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get seller by ID
app.get('/api/sellers/:id', async (req, res) => {
  try {
    const seller = await Seller.findById(req.params.id, { password: 0 });
    if (!seller) {
      return res.status(404).json({ error: 'Seller not found' });
    }
    res.json(seller);
  } catch (error) {
    console.error('Error fetching seller by ID:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// --- Farmer Routes ---
app.post('/api/farmers', async (req, res) => {
  const farmer = new Farmer(req.body);
  await farmer.save();
  res.json(farmer);
});
app.get('/api/farmers', async (req, res) => {
  const farmers = await Farmer.find({}, { password: 0 });
  res.json(farmers);
});

// Get farmer by ID
app.get('/api/farmers/:id', async (req, res) => {
  try {
    console.log('=== Farmer Details Request ===');
    console.log('Request params:', req.params);
    console.log('Request query:', req.query);
    
    const farmerId = req.params.id;
    console.log('Looking for farmer with ID:', farmerId);
    
    // First check if the ID is valid
    if (!mongoose.Types.ObjectId.isValid(farmerId)) {
      console.log('Invalid farmer ID format');
      return res.status(400).json({ error: 'Invalid farmer ID format' });
    }

    const farmer = await Farmer.findById(farmerId, { password: 0 });
    console.log('Database query result:', farmer);
    
    if (!farmer) {
      console.log('Farmer not found in database');
      return res.status(404).json({ error: 'Farmer not found' });
    }
    
    console.log('Found farmer:', {
      id: farmer._id,
      name: farmer.name,
      email: farmer.email
    });
    
    res.json(farmer);
  } catch (error) {
    console.error('Error in /api/farmers/:id:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      details: error.message 
    });
  }
});

// Get products by farmer ID
app.get('/api/products/farmer/:farmerId', async (req, res) => {
  try {
    console.log('=== Products by Farmer Request ===');
    console.log('Request params:', req.params);
    
    const farmerId = req.params.farmerId;
    console.log('Looking for products from farmer ID:', farmerId);
    
    // First check if the ID is valid
    if (!mongoose.Types.ObjectId.isValid(farmerId)) {
      console.log('Invalid farmer ID format');
      return res.status(400).json({ error: 'Invalid farmer ID format' });
    }

    // Check if farmer exists
    const farmer = await Farmer.findById(farmerId);
    if (!farmer) {
      console.log('Farmer not found');
      return res.status(404).json({ error: 'Farmer not found' });
    }

    const products = await Product.find({ farmer: farmerId });
    console.log('Found products:', products.length);
    
    res.json(products);
  } catch (error) {
    console.error('Error in /api/products/farmer/:farmerId:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      details: error.message 
    });
  }
});

// Farmer product listing routes
app.post('/api/farmer/products', async (req, res) => {
  try {
    const { name, description, price, quantity, category, images, location, farmerId } = req.body;
    
    const product = new Product({
      name,
      description,
      price,
      quantity,
      category,
      images,
      location,
      farmer: farmerId
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

app.get('/api/farmer/products/:farmerId', async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.params.farmerId });
    res.json(products);
  } catch (error) {
    console.error('Error fetching farmer products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Seller product viewing routes
app.get('/api/seller/products', async (req, res) => {
  try {
    const { category, location, minPrice, maxPrice } = req.query;
    
    let query = { farmer: { $exists: true } };
    
    if (category) query.category = category;
    if (location) query.location = location;
    if (minPrice) query.price = { ...query.price, $gte: Number(minPrice) };
    if (maxPrice) query.price = { ...query.price, $lte: Number(maxPrice) };
    
    const products = await Product.find(query)
      .populate('farmer', 'name email phone location')
      .sort({ createdAt: -1 });
      
    res.json(products);
  } catch (error) {
    console.error('Error fetching products for sellers:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// --- Product Routes ---
app.post('/api/products', async (req, res) => {
  try {
    const { name, description, price, quantity, category, images, location, sellerId } = req.body;
    
    const product = new Product({
      name,
      description,
      price,
      quantity,
      category,
      images,
      location,
      seller: sellerId
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const { category, location, minPrice, maxPrice } = req.query;
    let query = { isAvailable: true };

    if (category) query.category = category;
    if (location) query.location = { $regex: location, $options: 'i' };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const products = await Product.find(query)
      .populate('seller', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

app.get('/api/products/seller/:sellerId', async (req, res) => {
  try {
    const products = await Product.find({ seller: req.params.sellerId })
      .sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error('Error fetching seller products:', error);
    res.status(500).json({ error: 'Failed to fetch seller products' });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { name, description, price, quantity, category, images, location, isAvailable } = req.body;
    
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        price,
        quantity,
        category,
        images,
        location,
        isAvailable,
        updatedAt: Date.now()
      },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// --- Order Routes ---
app.post('/api/orders', async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json(order);
});
app.get('/api/orders', async (req, res) => {
  const orders = await Order.find().populate('product').populate('buyer').populate('seller').populate('farmer');
  res.json(orders);
});

// Create test products
app.post('/api/test/create-products', async (req, res) => {
  try {
    const { farmerId } = req.body;
    console.log('Creating test products for farmer:', farmerId);

    // Check if farmer exists
    const farmer = await Farmer.findById(farmerId);
    if (!farmer) {
      return res.status(404).json({ error: 'Farmer not found' });
    }

    const testProducts = [
      {
        name: 'Organic Tomatoes',
        description: 'Fresh, organic tomatoes grown using sustainable farming practices',
        price: 120,
        quantity: 50,
        category: 'Vegetables',
        images: ['https://images.unsplash.com/photo-1518977676601-b53f82aba655'],
        location: 'Punjab',
        farmer: farmerId
      },
      {
        name: 'Basmati Rice',
        description: 'Premium quality basmati rice, perfect for daily consumption',
        price: 80,
        quantity: 100,
        category: 'Grains',
        images: ['https://images.unsplash.com/photo-1601050690597-df0568f70950'],
        location: 'Haryana',
        farmer: farmerId
      },
      {
        name: 'Fresh Mangoes',
        description: 'Sweet and juicy Alphonso mangoes, hand-picked at peak ripeness',
        price: 200,
        quantity: 30,
        category: 'Fruits',
        images: ['https://images.unsplash.com/photo-1553279753-068af04e05a1'],
        location: 'Maharashtra',
        farmer: farmerId
      },
      {
        name: 'Organic Wheat',
        description: 'High-quality organic wheat suitable for making various dishes',
        price: 60,
        quantity: 200,
        category: 'Grains',
        images: ['https://images.unsplash.com/photo-1601050690597-df0568f70950'],
        location: 'Uttar Pradesh',
        farmer: farmerId
      },
      {
        name: 'Fresh Potatoes',
        description: 'Freshly harvested potatoes, perfect for all your cooking needs',
        price: 40,
        quantity: 150,
        category: 'Vegetables',
        images: ['https://images.unsplash.com/photo-1518977676601-b53f82aba655'],
        location: 'Punjab',
        farmer: farmerId
      }
    ];

    const createdProducts = await Product.insertMany(testProducts);
    console.log('Created products:', createdProducts.length);

    res.json({
      message: 'Test products created successfully',
      products: createdProducts
    });
  } catch (error) {
    console.error('Error creating test products:', error);
    res.status(500).json({ 
      error: 'Failed to create test products',
      details: error.message 
    });
  }
});

// Seller purchase product from farmer
app.post('/api/seller/purchase', async (req, res) => {
  try {
    const { productId, sellerId, quantity } = req.body;
    console.log('Purchase request:', { productId, sellerId, quantity });

    // Validate input
    if (!productId || !sellerId || !quantity || quantity <= 0) {
      return res.status(400).json({ error: 'Invalid purchase request' });
    }

    // Get the product
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if seller exists
    const seller = await Seller.findById(sellerId);
    if (!seller) {
      return res.status(404).json({ error: 'Seller not found' });
    }

    // Check if enough quantity is available
    if (product.quantity < quantity) {
      return res.status(400).json({ error: 'Insufficient quantity available' });
    }

    // Create a new product in seller's inventory
    const sellerProduct = new Product({
      name: product.name,
      description: product.description,
      price: product.price * 1.2, // Seller marks up price by 20%
      quantity: quantity,
      category: product.category,
      images: product.images,
      location: seller.address,
      seller: sellerId,
      originalPrice: product.price,
      purchaseDate: new Date()
    });

    // Update farmer's product quantity
    product.quantity -= quantity;
    if (product.quantity === 0) {
      product.isAvailable = false;
    }

    // Save changes
    await Promise.all([
      sellerProduct.save(),
      product.save()
    ]);

    console.log('Purchase completed successfully');
    res.json({
      message: 'Purchase successful',
      product: sellerProduct
    });
  } catch (error) {
    console.error('Error in purchase:', error);
    res.status(500).json({ 
      error: 'Failed to complete purchase',
      details: error.message 
    });
  }
});

// Get seller's inventory
app.get('/api/seller/inventory/:sellerId', async (req, res) => {
  try {
    const { sellerId } = req.params;
    console.log('Fetching inventory for seller:', sellerId);

    const inventory = await Product.find({ 
      seller: sellerId,
      isAvailable: true 
    });

    res.json(inventory);
  } catch (error) {
    console.error('Error fetching inventory:', error);
    res.status(500).json({ 
      error: 'Failed to fetch inventory',
      details: error.message 
    });
  }
});

// Customer purchase product
app.post('/api/customer/purchase', async (req, res) => {
  try {
    const { productId, buyerId, quantity, address } = req.body;
    console.log('Purchase request:', { productId, buyerId, quantity, address });

    // Validate input
    if (!productId || !buyerId || !quantity || !address) {
      return res.status(400).json({ error: 'Invalid purchase request' });
    }

    // Get the product
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if product is available
    if (!product.isAvailable || product.quantity < quantity) {
      return res.status(400).json({ error: 'Product not available in requested quantity' });
    }

    // Add order to product
    product.orders.push({
      buyer: buyerId,
      quantity,
      address,
      status: 'pending'
    });

    // Update product quantity
    product.quantity -= quantity;
    if (product.quantity === 0) {
      product.isAvailable = false;
    }

    await product.save();
    console.log('Order placed successfully');

    res.json({
      message: 'Order placed successfully',
      order: product.orders[product.orders.length - 1]
    });
  } catch (error) {
    console.error('Error in purchase:', error);
    res.status(500).json({ 
      error: 'Failed to place order',
      details: error.message 
    });
  }
});

// Get seller's orders
app.get('/api/seller/orders/:sellerId', async (req, res) => {
  try {
    const { sellerId } = req.params;
    console.log('Fetching orders for seller:', sellerId);

    const products = await Product.find({ 
      seller: sellerId,
      'orders.0': { $exists: true }
    }).populate('orders.buyer', 'name email phone');

    const orders = products.flatMap(product => 
      product.orders.map(order => ({
        ...order.toObject(),
        product: {
          _id: product._id,
          name: product.name,
          price: product.price
        }
      }))
    );

    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ 
      error: 'Failed to fetch orders',
      details: error.message 
    });
  }
});

// Update order status
app.put('/api/seller/orders/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    console.log('Updating order status:', { orderId, status });

    const product = await Product.findOne({ 'orders._id': orderId });
    if (!product) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const order = product.orders.id(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.status = status;
    await product.save();

    res.json({
      message: 'Order status updated successfully',
      order
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ 
      error: 'Failed to update order status',
      details: error.message 
    });
  }
});

// --- Cart Model and Routes ---

// Add to cart
app.post('/api/cart/add', async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }
    const itemIndex = cart.items.findIndex(i => i.product.toString() === productId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }
    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add to cart', details: error.message });
  }
});

// Get cart
app.get('/api/cart/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.params.userId }).populate('items.product');
    res.json(cart || { items: [] });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cart', details: error.message });
  }
});

// --- Payment Placeholder ---
app.post('/api/payment/checkout', (req, res) => {
  // Integrate Razorpay/Stripe here
  res.json({ message: 'Payment gateway integration coming soon.' });
});

// --- Delivery Tracking ---
app.post('/api/delivery/track', (req, res) => {
  // Integrate with logistics partner API here
  res.json({ message: 'Delivery tracking integration coming soon.' });
});

// --- Forum ---
app.post('/api/forum/posts', async (req, res) => {
  try {
    const { userId, content } = req.body;
    const post = new ForumPost({ user: userId, content });
    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create post', details: error.message });
  }
});

app.get('/api/forum/posts', async (req, res) => {
  try {
    const posts = await ForumPost.find().populate('user').sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch posts', details: error.message });
  }
});

// --- Chatbot Placeholder ---
app.post('/api/chatbot/ask', (req, res) => {
  // Integrate OpenAI or other chatbot API here
  res.json({ message: 'Chatbot integration coming soon.' });
});

app.post('/api/chat', async (req, res) => {
  const { message } = req.body;
  try {
    const groqRes = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: "llama3-70b-8192",
        messages: [
          { role: "system", content: "You are an agricultural assistant. Help farmers with marketplace listings, weather alerts, pest outbreaks, and government schemes." },
          { role: "user", content: message }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );
    res.json({ reply: groqRes.data.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: "Failed to get response from Groq" });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 