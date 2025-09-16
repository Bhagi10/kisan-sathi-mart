import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import type { UserRole } from "@/types/auth";
import Footer from "@/components/Footer";
import { registerUser } from "@/services/userService";

const userRoles: { id: UserRole; label: string }[] = [
  { id: "customer", label: "Customer" },
  { id: "farmer", label: "Farmer" },
  { id: "seller", label: "Seller" }
];

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>("customer");
  const navigate = useNavigate();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || !confirmPassword || !phone) {
      toast.error("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      await registerUser({
        email,
        phone,
        password,
        role: selectedRole,
      });
      toast.success("Sign up successful!");
      navigate(`/${selectedRole}-dashboard`);
    } catch (error) {
      toast.error("Sign up failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">Create an Account</CardTitle>
            <CardDescription className="text-center">
              Choose your role and sign up for KisanSathi Mart
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSignUp}>
              <div className="space-y-4">
                <Tabs 
                  defaultValue={selectedRole} 
                  onValueChange={(value) => setSelectedRole(value as UserRole)}
                  className="w-full"
                >
                  <TabsList className="grid grid-cols-3 mb-4">
                    {userRoles.map((role) => (
                      <TabsTrigger 
                        key={role.id} 
                        value={role.id}
                        className={selectedRole === role.id ? "bg-agri-green text-white" : ""}
                      >
                        {role.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  
                  {userRoles.map((role) => (
                    <TabsContent key={role.id} value={role.id} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="your@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input 
                          id="phone" 
                          type="tel" 
                          placeholder="Enter your phone number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input 
                          id="password" 
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirm Password</Label>
                        <Input 
                          id="confirmPassword" 
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          required
                        />
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
              
              <Button 
                type="submit" 
                className="w-full mt-6 bg-agri-green hover:bg-agri-green-dark"
              >
                Sign up
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
      
      <Footer />
    </div>
  );
};

export default SignUp;
