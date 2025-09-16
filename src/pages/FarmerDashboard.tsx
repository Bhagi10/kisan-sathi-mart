import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User } from "@/types/auth";
import Footer from "@/components/Footer";

const FarmerDashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        if (userData.role !== "farmer") {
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
              <p className="text-gray-600">Farmer Dashboard</p>
            </CardContent>
          </Card>

          {/* Sell Crops */}
          <Card>
            <CardHeader>
              <CardTitle>Sell Crops</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">List your crops for sale</p>
              <Button 
                variant="outline" 
                className="mt-4 w-full"
                onClick={() => navigate("/sell-crops")}
              >
                List New Crop
              </Button>
            </CardContent>
          </Card>

          {/* My Listings */}
          <Card>
            <CardHeader>
              <CardTitle>My Listings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">No active listings</p>
              <Button 
                variant="outline" 
                className="mt-4 w-full"
                onClick={() => navigate("/my-listings")}
              >
                Manage Listings
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full" onClick={() => navigate("/mandi")}>
                Check Mandi Prices
              </Button>
              <Button variant="outline" className="w-full" onClick={() => navigate("/weather")}>
                View Weather
              </Button>
              <Button variant="outline" className="w-full" onClick={() => navigate("/market-trends")}>
                Market Trends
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

          {/* Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">No pending orders</p>
              <Button 
                variant="outline" 
                className="mt-4 w-full"
                onClick={() => navigate("/orders")}
              >
                View Orders
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default FarmerDashboard;
