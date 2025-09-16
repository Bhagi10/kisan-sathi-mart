// Insert Buyers
const buyers = await Buyer.insertMany([
  { name: 'Rahul Sharma', email: 'rahul.sharma@gmail.com', phone: '+919876543210', address: 'Bandra, Mumbai, Maharashtra', region: 'West', state: 'Maharashtra', isVerified: true, password: '1234' },
  { name: 'Priya Verma', email: 'priya.verma@yahoo.com', phone: '+919812345678', address: 'Salt Lake, Kolkata, West Bengal', region: 'East', state: 'West Bengal', isVerified: true, password: '1234' },
  { name: 'Amit Kumar', email: 'amit.kumar@outlook.com', phone: '+919911223344', address: 'DLF Phase 3, Gurgaon, Haryana', region: 'North', state: 'Haryana', isVerified: false, password: '1234' },
  { name: 'Sneha Iyer', email: 'sneha.iyer@gmail.com', phone: '+918888777666', address: 'Mylapore, Chennai, Tamil Nadu', region: 'South', state: 'Tamil Nadu', isVerified: true, password: '1234' },
  { name: 'Vikram Reddy', email: 'vikram.reddy@gmail.com', phone: '+918765432109', address: 'Banjara Hills, Hyderabad, Telangana', region: 'South', state: 'Telangana', isVerified: false, password: '1234' },
]);

// Insert Farmers
const farmers = await Farmer.insertMany([
  { name: 'Manoj Patil', email: 'manoj.patil@farmmail.com', phone: '+919990001122', address: 'Nashik, Maharashtra', region: 'West', state: 'Maharashtra', isVerified: true, password: '1234' },
  { name: 'Kavita Yadav', email: 'kavita.yadav@agroindia.com', phone: '+919988776655', address: 'Aligarh, Uttar Pradesh', region: 'North', state: 'Uttar Pradesh', isVerified: true, password: '1234' },
  { name: 'Ramesh Gowda', email: 'ramesh.gowda@farmers.net', phone: '+919900112233', address: 'Mandya, Karnataka', region: 'South', state: 'Karnataka', isVerified: false, password: '1234' },
  { name: 'Sunita Raut', email: 'sunita.raut@ruralagro.com', phone: '+919811009988', address: 'Wardha, Maharashtra', region: 'West', state: 'Maharashtra', isVerified: true, password: '1234' },
  { name: 'Arun Nair', email: 'arun.nair@organicfarm.com', phone: '+919877665544', address: 'Thrissur, Kerala', region: 'South', state: 'Kerala', isVerified: true, password: '1234' },
]);

// Insert Sellers
const sellers = await Seller.insertMany([
  { name: 'Ankit Mehra', email: 'ankit.mehra@bazaar.com', phone: '+919955443322', address: 'Saket, New Delhi', region: 'North', state: 'Delhi', isVerified: true, password: '1234' },
  { name: 'Neha Joshi', email: 'neha.joshi@storeindia.com', phone: '+919944221100', address: 'MG Road, Bengaluru', region: 'South', state: 'Karnataka', isVerified: false, password: '1234' },
  { name: 'Suresh Babu', email: 'suresh.babu@mart.com', phone: '+919933445566', address: 'Adyar, Chennai', region: 'South', state: 'Tamil Nadu', isVerified: true, password: '1234' },
  { name: 'Meera Deshmukh', email: 'meera.deshmukh@bazaarbazaar.com', phone: '+919922334455', address: 'Pimpri, Pune', region: 'West', state: 'Maharashtra', isVerified: true, password: '1234' },
  { name: 'Ashok Singh', email: 'ashok.singh@agromarket.com', phone: '+919988776688', address: 'Lalpur, Ranchi', region: 'East', state: 'Jharkhand', isVerified: false, password: '1234' },
]); 