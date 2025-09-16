import React from 'react';
import { Link } from 'react-router-dom';
import farmingImg from '../assets/farming.png';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Welcome to Kisan Sathi Mart
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Your one-stop platform for farmers, sellers, and customers to connect and trade agricultural products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/signup"
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Get Started
              </Link>
              <Link
                to="/signin"
                className="border-2 border-green-600 text-green-600 px-6 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <img
              src={farmingImg}
              alt="Indian farmer ploughing field with oxen"
              className="rounded-lg shadow-xl object-cover w-full h-80"
            />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose Kisan Sathi Mart?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Direct Market Access</h3>
              <p className="text-gray-600">
                Connect directly with buyers and sellers without middlemen, ensuring fair prices for all.
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Real-time Updates</h3>
              <p className="text-gray-600">
                Get instant updates on market prices, weather conditions, and important alerts.
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Secure Transactions</h3>
              <p className="text-gray-600">
                Safe and secure payment processing with transparent tracking of orders.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 