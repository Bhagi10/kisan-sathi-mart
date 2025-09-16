import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { API_CONFIG } from '@/config/api';
import { Product } from '@/services/productService';

interface Seller {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  region: string;
  state: string;
  isVerified: boolean;
}

const SellerDetails: React.FC = () => {
  const { sellerId } = useParams<{ sellerId: string }>();
  const [seller, setSeller] = useState<Seller | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSellerDetails = async () => {
      try {
        // Fetch seller details
        const sellerResponse = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/sellers/${sellerId}`);
        if (!sellerResponse.ok) {
          throw new Error('Failed to fetch seller details');
        }
        const sellerData = await sellerResponse.json();
        setSeller(sellerData);

        // Fetch seller's products
        const productsResponse = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/products/seller/${sellerId}`);
        if (!productsResponse.ok) {
          throw new Error('Failed to fetch seller products');
        }
        const productsData = await productsResponse.json();
        setProducts(productsData);
      } catch (err) {
        setError('Failed to load seller information');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSellerDetails();
  }, [sellerId]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading seller details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h1 className="text-3xl font-bold mb-6">{seller?.name}'s Profile</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
            <div className="space-y-2">
              <p><span className="font-medium">Email:</span> {seller?.email}</p>
              <p><span className="font-medium">Phone:</span> {seller?.phone}</p>
              <p><span className="font-medium">Address:</span> {seller?.address}</p>
              <p><span className="font-medium">Region:</span> {seller?.region}</p>
              <p><span className="font-medium">State:</span> {seller?.state}</p>
              <p>
                <span className="font-medium">Status:</span>{' '}
                <span className={`px-2 py-1 rounded-full text-sm ${
                  seller?.isVerified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {seller?.isVerified ? 'Verified' : 'Pending Verification'}
                </span>
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Available Products</h2>
            {products.length === 0 ? (
              <p className="text-gray-600">No products available yet.</p>
            ) : (
              <div className="space-y-4">
                {products.map((product) => (
                  <div key={product._id} className="border rounded-lg p-4">
                    <h3 className="font-semibold">{product.name}</h3>
                    <p className="text-gray-600">{product.description}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-green-600 font-medium">₹{product.price}/kg</span>
                      <span className="text-gray-600">Available: {product.quantity} kg</span>
                    </div>
                    <div className="mt-2">
                      <span className="text-sm text-gray-500">Category: {product.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDetails; 