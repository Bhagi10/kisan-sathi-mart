import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User } from "@/types/auth";
import Footer from "@/components/Footer";

const CustomerDashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        if (userData.role !== "customer") {
          navigate(`/${userData.role}-dashboard`);
          return;
        }
        setUser(userData);
      } catch (error) {
        console.error("Failed to parse user data:", error);
        navigate("/signin");
      }
    } else {
      navigate("/signin");
    }
  }, [navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Welcome Card */}
          <Card>
            <CardHeader>
              <CardTitle>Welcome, {user.username}!</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Customer Dashboard</p>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">No recent orders</p>
              <Button 
                variant="outline" 
                className="mt-4 w-full"
                onClick={() => navigate("/orders")}
              >
                View All Orders
              </Button>
            </CardContent>
          </Card>

          {/* Shopping Cart */}
          <Card>
            <CardHeader>
              <CardTitle>Shopping Cart</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Your cart is empty</p>
              <Button 
                variant="outline" 
                className="mt-4 w-full"
                onClick={() => navigate("/cart")}
              >
                View Cart
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full" onClick={() => navigate("/products")}>
                Browse Products
              </Button>
              <Button variant="outline" className="w-full" onClick={() => navigate("/mandi")}>
                Check Mandi Prices
              </Button>
              <Button variant="outline" className="w-full" onClick={() => navigate("/weather")}>
                View Weather
              </Button>
            </CardContent>
          </Card>

          {/* Price Alerts */}
          <Card>
            <CardHeader>
              <CardTitle>Price Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">No active price alerts</p>
              <Button 
                variant="outline" 
                className="mt-4 w-full"
                onClick={() => navigate("/alerts")}
              >
                Manage Alerts
              </Button>
            </CardContent>
          </Card>

          {/* Favorites */}
          <Card>
            <CardHeader>
              <CardTitle>Favorites</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">No favorite items</p>
              <Button 
                variant="outline" 
                className="mt-4 w-full"
                onClick={() => navigate("/favorites")}
              >
                View Favorites
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CustomerDashboard;
