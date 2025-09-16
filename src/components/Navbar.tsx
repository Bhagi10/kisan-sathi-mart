import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, User as UserIcon, Menu, X, LogOut, Bell } from "lucide-react";
import { toast } from "sonner";
import type { User } from "@/types/auth";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      } catch (error) {
        console.error("Failed to parse user data:", error);
      }
    }
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("user");
    setUser(null);
    toast.success("Signed out successfully");
    navigate("/");
  };

  const handleCartClick = () => {
    navigate("/cart");
  };

  const handleUserClick = () => {
    if (user && user.isAuthenticated) {
      // If logged in, show profile or sign out options
      // This could be expanded to show a dropdown in the future
    } else {
      navigate("/signin");
    }
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-agri-green-dark text-2xl font-bold">KisanSathi</span>
              <span className="ml-1 text-agri-green font-medium">Mart</span>
            </Link>
            <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
              <Link to="/products" className="border-transparent text-gray-700 hover:text-agri-green hover:border-agri-green inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Products
              </Link>
              <Link to="/weather" className="border-transparent text-gray-700 hover:text-agri-green hover:border-agri-green inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Weather
              </Link>
              <Link to="/alerts" className="border-transparent text-gray-700 hover:text-agri-green hover:border-agri-green inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Alerts
              </Link>
              <Link to="/mandi" className="border-transparent text-gray-700 hover:text-agri-green hover:border-agri-green inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Mandi Prices
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="icon">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleCartClick}>
              <ShoppingCart className="h-4 w-4" />
            </Button>
            <Link to="/notifications" className="relative group">
              <Bell className="h-6 w-6 text-agri-green hover:text-agri-green-dark transition" />
            </Link>
            {user && user.isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <Button variant="default" className="bg-agri-green hover:bg-agri-green-dark">
                  <UserIcon className="h-4 w-4 mr-2" /> 
                  {user.username} ({user.role.charAt(0).toUpperCase() + user.role.slice(1)})
                </Button>
                <Button variant="outline" onClick={handleSignOut}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Button 
                  variant="default" 
                  className="bg-agri-green hover:bg-agri-green-dark"
                  onClick={handleUserClick}
                >
                  <UserIcon className="h-4 w-4 mr-2" /> Sign In
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => navigate('/signup')}
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>
          <div className="flex items-center sm:hidden">
            <Button variant="ghost" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="sm:hidden">
          <div className="pt-2 pb-4 space-y-1">
            <Link to="/products" className="block pl-3 pr-4 py-2 border-l-4 text-base font-medium border-transparent text-gray-700 hover:bg-gray-50 hover:border-agri-green hover:text-agri-green">
              Products
            </Link>
            <Link to="/weather" className="block pl-3 pr-4 py-2 border-l-4 text-base font-medium border-transparent text-gray-700 hover:bg-gray-50 hover:border-agri-green hover:text-agri-green">
              Weather
            </Link>
            <Link to="/alerts" className="block pl-3 pr-4 py-2 border-l-4 text-base font-medium border-transparent text-gray-700 hover:bg-gray-50 hover:border-agri-green hover:text-agri-green">
              Alerts
            </Link>
            <Link to="/mandi" className="block pl-3 pr-4 py-2 border-l-4 text-base font-medium border-transparent text-gray-700 hover:bg-gray-50 hover:border-agri-green hover:text-agri-green">
              Mandi Prices
            </Link>
            <div className="flex items-center justify-between px-3 py-2">
              <Button variant="outline" size="icon">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={handleCartClick}>
                <ShoppingCart className="h-4 w-4" />
              </Button>
              <Link to="/notifications" className="relative group">
                <Bell className="h-6 w-6 text-agri-green hover:text-agri-green-dark transition" />
              </Link>
              {user && user.isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <Button variant="default" className="bg-agri-green hover:bg-agri-green-dark">
                    <UserIcon className="h-4 w-4 mr-2" /> 
                    {user.username} ({user.role.charAt(0).toUpperCase() + user.role.slice(1)})
                  </Button>
                  <Button variant="outline" onClick={handleSignOut}>
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="default" 
                    className="bg-agri-green hover:bg-agri-green-dark"
                    onClick={handleUserClick}
                  >
                    <UserIcon className="h-4 w-4 mr-2" /> Sign In
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => navigate('/signup')}
                  >
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
