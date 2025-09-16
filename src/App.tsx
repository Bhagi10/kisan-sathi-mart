import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import Home from '@/pages/Home';
import SignIn from '@/pages/SignIn';
import SignUp from '@/pages/SignUp';
import Dashboard from '@/pages/Dashboard';
import SellCrops from '@/pages/SellCrops';
import MyListings from '@/pages/MyListings';
import Orders from '@/pages/Orders';
import Products from "@/pages/Products";
import Weather from "./pages/Weather";
import Alerts from "./pages/Alerts";
import MandiPrices from "./pages/MandiPrices";
import Cart from "./pages/Cart";
import CustomerDashboard from "./pages/CustomerDashboard";
import FarmerDashboard from "./pages/FarmerDashboard";
import SellerDashboard from "./pages/SellerDashboard";
import NotFound from "./pages/NotFound";
import Notifications from "./pages/Notifications";
import SellerDetails from '@/pages/SellerDetails';
import Marketplace from '@/pages/Marketplace';
import AddProduct from '@/pages/AddProduct';
import Farmers from '@/pages/Farmers';
import FarmerDetails from '@/pages/FarmerDetails';
import SellerProducts from '@/pages/SellerProducts';
import ProductDetails from '@/pages/ProductDetails';
import Forum from '@/pages/Forum';
import Chatbot from '@/pages/Chatbot';
import AgriBotChatWidget from '@/components/AgriBotChatWidget';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <AgriBotChatWidget />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/sell-crops" element={<SellCrops />} />
              <Route path="/my-listings" element={<MyListings />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/products" element={<Products />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/mandi" element={<MandiPrices />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/customer-dashboard" element={<CustomerDashboard />} />
              <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
              <Route path="/seller-dashboard" element={<SellerDashboard />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/seller/:id" element={<SellerDetails />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/add-product" element={<AddProduct />} />
              <Route path="/farmers" element={<Farmers />} />
              <Route path="/farmer/:id" element={<FarmerDetails />} />
              <Route path="/seller/products" element={<SellerProducts />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/forum" element={<Forum />} />
              <Route path="/chatbot" element={<Chatbot />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
