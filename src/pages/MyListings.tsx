import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getSellerProducts, Product } from '@/services/productService';
import { createOrder } from '@/services/orderService';

const MyListings: React.FC = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [purchaseQuantity, setPurchaseQuantity] = useState<{ [key: string]: number }>({});
  const [purchaseLoading, setPurchaseLoading] = useState<{ [key: string]: boolean }>({});
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    if (user?.role === 'seller') {
      fetchProducts();
    }
  }, [user, filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const sellerProducts = await getSellerProducts({
        category: filters.category || undefined,
        location: filters.location || undefined,
        minPrice: filters.minPrice ? parseFloat(filters.minPrice) : undefined,
        maxPrice: filters.maxPrice ? parseFloat(filters.maxPrice) : undefined
      });
      setProducts(sellerProducts);
      // Initialize purchase quantities
      const initialQuantities = sellerProducts.reduce((acc, product) => {
        acc[product._id] = 1;
        return acc;
      }, {} as { [key: string]: number });
      setPurchaseQuantity(initialQuantities);
    } catch (err) {
      setError('Failed to fetch products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleQuantityChange = (productId: string, value: string) => {
    const quantity = parseInt(value);
    if (quantity > 0) {
      setPurchaseQuantity(prev => ({ ...prev, [productId]: quantity }));
    }
  };

  const handlePurchase = async (product: Product) => {
    if (!user?.email) {
      setError('User not authenticated');
      return;
    }

    const quantity = purchaseQuantity[product._id];
    if (!quantity || quantity <= 0) {
      setError('Please enter a valid quantity');
      return;
    }

    if (quantity > product.quantity) {
      setError(`Only ${product.quantity} units available`);
      return;
    }

    try {
      setPurchaseLoading(prev => ({ ...prev, [product._id]: true }));
      await createOrder({
        productId: product._id,
        quantity,
        sellerId: user.email,
        farmerId: product.farmer?._id || ''
      });
      
      // Update the product quantity in the local state
      setProducts(prev => prev.map(p => 
        p._id === product._id 
          ? { ...p, quantity: p.quantity - quantity }
          : p
      ));
      
      setError(null);
    } catch (err) {
      setError('Failed to place order');
      console.error(err);
    } finally {
      setPurchaseLoading(prev => ({ ...prev, [product._id]: false }));
    }
  };

  if (!user || user.role !== 'seller') {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-4">Access Denied</h2>
          <p className="text-center text-gray-600">You need to be logged in as a seller to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Products</h2>
          
          {/* Filters */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
              <select
                id="category"
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                <option value="">All Categories</option>
                <option value="Grains">Grains</option>
                <option value="Fruits">Fruits</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Spices">Spices</option>
                <option value="Oil">Oil</option>
              </select>
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                placeholder="Enter location"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="minPrice" className="block text-sm font-medium text-gray-700">Min Price (₹)</label>
              <input
                type="number"
                id="minPrice"
                name="minPrice"
                value={filters.minPrice}
                onChange={handleFilterChange}
                min="0"
                step="0.01"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="maxPrice" className="block text-sm font-medium text-gray-700">Max Price (₹)</label>
              <input
                type="number"
                id="maxPrice"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                min="0"
                step="0.01"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Products Grid */}
          {error && (
            <div className="text-red-600 text-sm mb-4">{error}</div>
          )}

          {loading ? (
            <div className="text-center">Loading products...</div>
          ) : products.length === 0 ? (
            <div className="text-center text-gray-500">No products found matching your criteria</div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map(product => (
                <div key={product._id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                  {product.images[0] && (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                  )}
                  <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                  
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-indigo-600 font-semibold">₹{product.price}</span>
                    <span className="text-gray-500 text-sm">{product.quantity} units available</span>
                  </div>

                  {product.farmer && (
                    <div className="border-t pt-2 mt-2">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Farmer:</span> {product.farmer.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Location:</span> {product.location}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Contact:</span> {product.farmer.phone}
                      </p>
                    </div>
                  )}

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor={`quantity-${product._id}`} className="text-sm font-medium text-gray-700">
                        Quantity
                      </label>
                      <input
                        type="number"
                        id={`quantity-${product._id}`}
                        min="1"
                        max={product.quantity}
                        value={purchaseQuantity[product._id] || 1}
                        onChange={(e) => handleQuantityChange(product._id, e.target.value)}
                        className="w-20 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                      />
                    </div>
                    <button
                      className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                      onClick={() => handlePurchase(product)}
                      disabled={purchaseLoading[product._id] || product.quantity === 0}
                    >
                      {purchaseLoading[product._id] ? 'Processing...' : 'Purchase'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyListings; 