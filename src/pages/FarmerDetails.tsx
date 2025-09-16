import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API_CONFIG } from '@/config/api';
import { useAuth } from '@/contexts/AuthContext';
import { getFarmerProducts, sellerPurchaseProduct } from '@/services/productService';
import { Product } from '@/services/productService';
import { toast } from 'sonner';

interface Farmer {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  region: string;
  state: string;
  isVerified: boolean;
}

const FarmerDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [farmer, setFarmer] = useState<Farmer | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [purchaseQuantity, setPurchaseQuantity] = useState<{ [key: string]: number }>({});
  const [purchasing, setPurchasing] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const fetchFarmerDetails = async () => {
      if (!id) {
        setError('No farmer ID provided');
        setLoading(false);
        return;
      }

      try {
        console.log('Starting to fetch farmer details...');
        
        // Fetch farmer details
        const farmerResponse = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/farmers/${id}`);
        console.log('Farmer response status:', farmerResponse.status);
        
        if (!farmerResponse.ok) {
          const errorData = await farmerResponse.json();
          console.error('Farmer API error:', errorData);
          throw new Error(errorData.error || `Failed to fetch farmer details (${farmerResponse.status})`);
        }
        
        const farmerData = await farmerResponse.json();
        console.log('Received farmer data:', farmerData);
        
        if (!farmerData) {
          throw new Error('No farmer data received');
        }
        
        setFarmer(farmerData);

        // Fetch farmer's products
        console.log('Fetching products...');
        const productsData = await getFarmerProducts(id);
        console.log('Received products data:', productsData);
        setProducts(productsData);
      } catch (err) {
        console.error('Error in fetchFarmerDetails:', err);
        setError(err instanceof Error ? err.message : 'Failed to load farmer information');
        // Redirect to farmers list after 3 seconds if there's an error
        setTimeout(() => {
          navigate('/farmers');
        }, 3000);
      } finally {
        setLoading(false);
      }
    };

    fetchFarmerDetails();
  }, [id, navigate]);

  const handlePurchase = async (productId: string) => {
    if (!user?.id) {
      setError('Please sign in to purchase products');
      return;
    }

    if (user.role !== 'seller') {
      setError('Only sellers can purchase products from farmers');
      return;
    }

    const quantity = purchaseQuantity[productId] || 1;
    if (quantity <= 0) {
      setError('Please enter a valid quantity');
      return;
    }

    try {
      setPurchasing(prev => ({ ...prev, [productId]: true }));
      
      const purchasedProduct = await sellerPurchaseProduct(productId, user.id, quantity);
      console.log('Purchase successful:', purchasedProduct);

      // Show success message
      toast.success('Purchase successful');
      
      // Refresh the products list
      if (id) {
        const productsData = await getFarmerProducts(id);
        setProducts(productsData);
      }
      
      // Reset quantity input
      setPurchaseQuantity(prev => ({ ...prev, [productId]: 1 }));
      
      // Clear any previous errors
      setError(null);
    } catch (error) {
      console.error('Purchase error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to purchase product';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setPurchasing(prev => ({ ...prev, [productId]: false }));
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      if (!id) return;
      const data = await getFarmerProducts(id);
      setProducts(data);
    } catch (error) {
      setError('Failed to fetch products');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading farmer details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
          <p className="mt-2 text-sm">Redirecting to farmers list...</p>
        </div>
      </div>
    );
  }

  if (!farmer) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
          <p>Farmer not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h1 className="text-3xl font-bold mb-6">{farmer.name}'s Profile</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
            <div className="space-y-2">
              <p><span className="font-medium">Email:</span> {farmer.email}</p>
              <p><span className="font-medium">Phone:</span> {farmer.phone}</p>
              <p><span className="font-medium">Address:</span> {farmer.address}</p>
              <p><span className="font-medium">Region:</span> {farmer.region}</p>
              <p><span className="font-medium">State:</span> {farmer.state}</p>
              <p>
                <span className="font-medium">Status:</span>{' '}
                <span className={`px-2 py-1 rounded-full text-sm ${
                  farmer.isVerified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {farmer.isVerified ? 'Verified' : 'Pending Verification'}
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
                    {user?.role === 'seller' && (
                      <div className="flex items-center gap-4 mt-2">
                        <input
                          type="number"
                          min="1"
                          max={product.quantity}
                          value={purchaseQuantity[product._id] || 1}
                          onChange={(e) => setPurchaseQuantity(prev => ({
                            ...prev,
                            [product._id]: parseInt(e.target.value)
                          }))}
                          className="w-20 px-3 py-2 border rounded-md"
                        />
                        <button
                          onClick={() => handlePurchase(product._id)}
                          disabled={purchasing[product._id]}
                          className={`px-4 py-2 rounded-md ${
                            purchasing[product._id]
                              ? 'bg-gray-400 cursor-not-allowed'
                              : 'bg-green-500 hover:bg-green-600 text-white'
                          }`}
                        >
                          {purchasing[product._id] ? 'Purchasing...' : 'Purchase'}
                        </button>
                      </div>
                    )}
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

export default FarmerDetails; 