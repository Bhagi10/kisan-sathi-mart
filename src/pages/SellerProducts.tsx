import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getProducts, purchaseProduct, getSellerInventory, createSellerProduct, sellerPurchaseProduct } from '@/services/productService';
import { Product } from '@/services/productService';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const SellerProducts: React.FC = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [inventory, setInventory] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [purchaseQuantity, setPurchaseQuantity] = useState<{ [key: string]: number }>({});
  const [purchasing, setPurchasing] = useState<{ [key: string]: boolean }>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    category: '',
    images: '',
    location: '',
  });
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchProducts();
    if (user?.id) {
      fetchInventory();
    }
  }, [user]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      setError('Failed to fetch products');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchInventory = async () => {
    try {
      if (!user?.id) return;
      const data = await getSellerInventory(user.id);
      setInventory(data);
    } catch (error) {
      console.error('Failed to fetch inventory:', error);
    }
  };

  const handlePurchase = async (productId: string) => {
    if (!user?.id) {
      setError('Please sign in to purchase products');
      return;
    }

    const quantity = purchaseQuantity[productId] || 1;
    if (quantity <= 0) {
      setError('Please enter a valid quantity');
      return;
    }

    try {
      setPurchasing(prev => ({ ...prev, [productId]: true }));
      await purchaseProduct(productId, user.id, quantity);
      await Promise.all([fetchProducts(), fetchInventory()]);
      setPurchaseQuantity(prev => ({ ...prev, [productId]: 1 }));
    } catch (error) {
      setError('Failed to purchase product');
      console.error(error);
    } finally {
      setPurchasing(prev => ({ ...prev, [productId]: false }));
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;
    setAdding(true);
    try {
      await createSellerProduct({
        name: newProduct.name,
        description: newProduct.description,
        price: Number(newProduct.price),
        quantity: Number(newProduct.quantity),
        category: newProduct.category,
        images: newProduct.images ? [newProduct.images] : [],
        location: newProduct.location,
        seller: user.id,
      });
      setShowAddModal(false);
      setNewProduct({ name: '', description: '', price: '', quantity: '', category: '', images: '', location: '' });
      await fetchInventory();
    } catch (err) {
      alert('Failed to add product');
    } finally {
      setAdding(false);
    }
  };

  const handleBuyFromFarmer = async (productId: string, quantity: number) => {
    if (!user?.id) return;
    try {
      await sellerPurchaseProduct(productId, user.id, quantity);
      await Promise.all([fetchProducts(), fetchInventory()]);
    } catch (err) {
      alert('Failed to buy from farmer');
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center p-4">{error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Available Products</h1>
      <Button className="mb-6 bg-agri-green hover:bg-agri-green-dark" onClick={() => setShowAddModal(true)}>
        + Add New Product
      </Button>
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add New Product</h2>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">Name</label>
                <Input value={newProduct.name} onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Description</label>
                <Input value={newProduct.description} onChange={e => setNewProduct(p => ({ ...p, description: e.target.value }))} />
              </div>
              <div>
                <label className="block mb-1 font-medium">Category</label>
                <Input value={newProduct.category} onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Quantity</label>
                <Input type="number" value={newProduct.quantity} onChange={e => setNewProduct(p => ({ ...p, quantity: e.target.value }))} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Price (₹)</label>
                <Input type="number" value={newProduct.price} onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Image URL</label>
                <Input value={newProduct.images} onChange={e => setNewProduct(p => ({ ...p, images: e.target.value }))} />
              </div>
              <div>
                <label className="block mb-1 font-medium">Location</label>
                <Input value={newProduct.location} onChange={e => setNewProduct(p => ({ ...p, location: e.target.value }))} required />
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
                <Button type="submit" className="bg-agri-green hover:bg-agri-green-dark" disabled={adding}>
                  {adding ? 'Adding...' : 'Add Product'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product._id} className="bg-white rounded-lg shadow-md p-6">
            <img 
              src={product.images[0]} 
              alt={product.name}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
            <p className="text-gray-600 mb-2">{product.description}</p>
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-bold">₹{product.price}</span>
              <span className="text-sm text-gray-500">Available: {product.quantity}</span>
            </div>
            <div className="flex items-center gap-4">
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
              {product.farmer ? (
                <Button
                  onClick={() => handleBuyFromFarmer(product._id, purchaseQuantity[product._id] || 1)}
                  disabled={purchasing[product._id]}
                  className={`px-4 py-2 rounded-md ${purchasing[product._id] ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
                >
                  {purchasing[product._id] ? 'Buying...' : 'Buy from Farmer'}
                </Button>
              ) : (
                <Button
                  onClick={() => handlePurchase(product._id)}
                  disabled={purchasing[product._id]}
                  className={`px-4 py-2 rounded-md ${purchasing[product._id] ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600 text-white'}`}
                >
                  {purchasing[product._id] ? 'Purchasing...' : 'Purchase'}
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-12 mb-6">Your Inventory</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {inventory.map((product) => (
          <div key={product._id} className="bg-white rounded-lg shadow-md p-6">
            <img 
              src={product.images[0]} 
              alt={product.name}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
            <p className="text-gray-600 mb-2">{product.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold">₹{product.price}</span>
              <span className="text-sm text-gray-500">Quantity: {product.quantity}</span>
            </div>
            <div className="mt-2 text-sm text-gray-500">
              Original Price: ₹{product.originalPrice}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellerProducts; 