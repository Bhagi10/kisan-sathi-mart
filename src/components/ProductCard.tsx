import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, Tag } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from '@/contexts/AuthContext';
import { API_CONFIG } from '@/config/api';

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
}

const ProductCard = ({ id, name, category, price, image }: ProductCardProps) => {
  const { user } = useAuth();
  console.log('Current user in ProductCard:', user);

  const handleAddToCart = async () => {
    if (!user?.id) {
      toast.error('Please sign in to add to cart');
      return;
    }
    try {
      console.log('Adding to cart:', { userId: user.id, productId: id, quantity: 1 });
      const res = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userId: user.id, 
          productId: id,  // This is the product ID from props
          quantity: 1 
        }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to add to cart');
      }
      toast.success('Added to cart successfully!');
    } catch (err) {
      console.error('Error adding to cart:', err);
      toast.error(err instanceof Error ? err.message : 'Failed to add to cart');
    }
  };

  return (
    <Card className="overflow-hidden transition-all duration-200 hover:shadow-lg">
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200 xl:aspect-w-7 xl:aspect-h-8">
        <img
          src={image}
          alt={name}
          className="h-48 w-full object-cover object-center group-hover:opacity-75"
        />
      </div>
      <CardHeader className="p-4 pb-0">
        <div className="flex items-center text-sm text-gray-500 mb-1">
          <Tag className="h-3 w-3 mr-1" />
          {category}
        </div>
        <CardTitle className="text-lg">{name}</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <CardDescription>
          <span className="mt-1 font-medium text-lg text-agri-green-dark block">
            ₹{price.toFixed(2)}
          </span>
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full bg-agri-green hover:bg-agri-green-dark"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
