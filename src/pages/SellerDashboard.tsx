import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User } from "@/types/auth";
import Footer from "@/components/Footer";

const SellerDashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        if (userData.role !== "seller") {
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
              <p className="text-gray-600">Seller Dashboard</p>
            </CardContent>
          </Card>

          {/* Add Products */}
          <Card>
            <CardHeader>
              <CardTitle>Add Products</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">List new products for sale</p>
              <Button 
                variant="outline" 
                className="mt-4 w-full"
                onClick={() => navigate("/add-product")}
              >
                Add New Product
              </Button>
            </CardContent>
          </Card>

          {/* My Products */}
          <Card>
            <CardHeader>
              <CardTitle>My Products</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">No products listed</p>
              <Button 
                variant="outline" 
                className="mt-4 w-full"
                onClick={() => navigate("/my-products")}
              >
                Manage Products
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full" onClick={() => navigate("/orders")}>
                View Orders
              </Button>
              <Button variant="outline" className="w-full" onClick={() => navigate("/inventory")}>
                Check Inventory
              </Button>
              <Button variant="outline" className="w-full" onClick={() => navigate("/analytics")}>
                View Analytics
              </Button>
            </CardContent>
          </Card>

          {/* Orders */}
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

          {/* Connect with Farmers */}
          <Card>
            <CardHeader>
              <CardTitle>Connect with Farmers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Find farmers to source from</p>
              <Button 
                variant="outline" 
                className="mt-4 w-full"
                onClick={() => navigate("/farmers")}
              >
                Browse Farmers
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default SellerDashboard;
