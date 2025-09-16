import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { getProduct, purchaseProduct } from '@/services/productService';
import { Product } from '@/services/productService';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [purchasing, setPurchasing] = useState(false);

  React.useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (!id) return;
        const data = await getProduct(id);
        setProduct(data);
      } catch (error) {
        setError('Failed to fetch product details');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handlePurchase = async () => {
    if (!user?.id) {
      setError('Please sign in to purchase products');
      return;
    }

    if (!address) {
      setError('Please enter your delivery address');
      return;
    }

    try {
      setPurchasing(true);
      await purchaseProduct(product!._id, user.id, quantity, address);
      navigate('/orders');
    } catch (error) {
      setError('Failed to purchase product');
      console.error(error);
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center p-4">{error}</div>;
  }

  if (!product) {
    return <div className="text-center p-4">Product not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <div className="flex items-center justify-between mb-6">
            <span className="text-2xl font-bold">₹{product.price}</span>
            <span className="text-sm text-gray-500">
              Available: {product.quantity}
            </span>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <input
              type="number"
              min="1"
              max={product.quantity}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="w-20 px-3 py-2 border rounded-md"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Delivery Address
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
              rows={3}
              placeholder="Enter your delivery address"
            />
          </div>
          <button
            onClick={handlePurchase}
            disabled={purchasing || !user}
            className={`w-full py-3 px-4 rounded-md ${
              purchasing || !user
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {!user ? 'Sign in to Purchase' : purchasing ? 'Purchasing...' : 'Purchase'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails; 