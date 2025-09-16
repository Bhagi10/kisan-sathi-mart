import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { UserRole } from "@/types/auth";
import Footer from "@/components/Footer";
import { toast } from "sonner";
import { signIn } from "@/services/authService";

const userRoles: { id: UserRole; label: string }[] = [
  { id: "customer", label: "Customer" },
  { id: "farmer", label: "Farmer" },
  { id: "seller", label: "Seller" }
];

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>("customer");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    
    try {
      const user = await signIn(email, password, selectedRole);
      
      // Store user info in localStorage
      localStorage.setItem("user", JSON.stringify(user));
      
      toast.success(`Signed in as ${user.username} (${user.role})`);
      
      // Redirect to appropriate dashboard based on role
      navigate(`/${user.role}-dashboard`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Sign in failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">Sign in to KisanSathi Mart</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSignIn}>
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
                          disabled={isLoading}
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
                          disabled={isLoading}
                        />
                      </div>
                      <div className="text-sm text-right">
                        <Link to="/forgot-password" className="text-agri-green hover:underline">
                          Forgot your password?
                        </Link>
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
              
              <Button 
                type="submit" 
                className="w-full mt-6 bg-agri-green hover:bg-agri-green-dark"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </Button>
            </form>
            
            <div className="mt-4 text-center text-sm">
              Don't have an account?{" "}
              <Link to="/signup" className="text-agri-green hover:underline">
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
      
      <Footer />
    </div>
  );
};

export default SignIn;
