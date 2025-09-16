import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2 } from "lucide-react";
import Footer from "@/components/Footer";
import { toast } from "sonner";
import { useAuth } from '@/contexts/AuthContext';
import { API_CONFIG } from '@/config/api';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  productId: string;
}

const Cart = () => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [couponCode, setCouponCode] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch cart from backend
  useEffect(() => {
    const fetchCart = async () => {
      if (!user?.id) return;
      setLoading(true);
      try {
        const res = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/cart/${user.id}`);
        if (!res.ok) throw new Error('Failed to fetch cart');
        const data = await res.json();
        const items: CartItem[] = (data?.items || []).map((item: any) => ({
          id: item._id,
          name: item.product?.name || '',
          price: item.product?.price || 0,
          quantity: item.quantity,
          image: item.product?.images?.[0] || '',
          productId: item.product?._id || '',
        }));
        setCartItems(items);
      } catch (err) {
        toast.error('Failed to load cart');
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, [user]);

  // Add or update item in cart
  const updateCart = async (productId: string, quantity: number) => {
    if (!user?.id) return;
    try {
      const res = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, productId, quantity }),
      });
      if (!res.ok) throw new Error('Failed to update cart');
      const data = await res.json();
      const items: CartItem[] = (data?.items || []).map((item: any) => ({
        id: item._id,
        name: item.product?.name || '',
        price: item.product?.price || 0,
        quantity: item.quantity,
        image: item.product?.images?.[0] || '',
        productId: item.product?._id || '',
      }));
      setCartItems(items);
    } catch (err) {
      toast.error('Failed to update cart');
    }
  };

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateCart(productId, newQuantity);
  };

  const removeItem = (productId: string) => {
    // Set quantity to 0 to remove
    setCartItems(items => items.filter(item => item.productId !== productId));
    updateCart(productId, 0);
    toast.success("Item removed from cart");
  };

  const applyCoupon = () => {
    if (couponCode.trim()) {
      toast.info("Coupon applied successfully");
    } else {
      toast.error("Please enter a valid coupon code");
    }
  };

  const checkout = () => {
    toast.success("Order placed successfully!");
    setCartItems([]);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = couponCode ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal > 0 ? 99 : 0;
  const total = subtotal - discount + shipping;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-grow py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h1>
        {loading ? (
          <div className="text-center py-16">Loading...</div>
        ) : cartItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <h2 className="text-xl font-medium text-gray-700 mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Looks like you haven't added any products to your cart yet.</p>
            <Link to="/products">
              <Button className="bg-agri-green hover:bg-agri-green-dark">
                Continue Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-2/3">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-200">
                  {cartItems.map(item => (
                    <div key={item.productId} className="flex p-4 sm:p-6">
                      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <div className="ml-4 flex flex-1 flex-col">
                        <div className="flex justify-between text-base font-medium text-gray-900">
                          <h3>{item.name}</h3>
                          <p className="ml-4">₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <div className="flex items-center justify-between text-sm mt-2">
                          <div className="flex items-center border rounded">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="px-4">{item.quantity}</span>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-red-500" 
                            onClick={() => removeItem(item.productId)}
                          >
                            <Trash2 className="h-4 w-4 mr-1" /> Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:w-1/3">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
                <div className="space-y-4">
                  <div className="flex justify-between text-base text-gray-600">
                    <p>Subtotal</p>
                    <p>₹{subtotal.toFixed(2)}</p>
                  </div>
                  <div className="flex justify-between text-base text-gray-600">
                    <p>Shipping</p>
                    <p>₹{shipping.toFixed(2)}</p>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-base text-green-600">
                      <p>Discount</p>
                      <p>-₹{discount.toFixed(2)}</p>
                    </div>
                  )}
                  <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-medium text-gray-900">
                    <p>Total</p>
                    <p>₹{total.toFixed(2)}</p>
                  </div>
                </div>
                <div className="mt-6">
                  <div className="flex space-x-2 mb-4">
                    <Input
                      type="text"
                      placeholder="Coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button 
                      onClick={applyCoupon}
                      variant="outline"
                    >
                      Apply
                    </Button>
                  </div>
                  <Button 
                    onClick={checkout}
                    className="w-full bg-agri-green hover:bg-agri-green-dark"
                  >
                    Checkout
                  </Button>
                  <div className="mt-4 text-center">
                    <Link to="/products" className="text-agri-green hover:underline text-sm">
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
