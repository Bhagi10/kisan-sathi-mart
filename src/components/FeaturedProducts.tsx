import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import ProductCard from "./ProductCard";
import { API_CONFIG } from '@/config/api';

const FeaturedProducts = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Seeds", "Fertilizers", "Tools", "Irrigation"];

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/products`);
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts = activeCategory === "All"
    ? products
    : products.filter(product => product.category === activeCategory);

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-agri-green font-semibold tracking-wide uppercase">Shop</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Featured Products
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            Quality agricultural supplies to help your farm thrive.
          </p>
        </div>

        <div className="mt-8 flex justify-center space-x-2 overflow-x-auto pb-4">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              className={
                `${activeCategory === category ? 'bg-agri-green hover:bg-agri-green-dark' : ''} whitespace-nowrap`
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {loading ? (
          <div className="mt-6 text-center text-gray-500">Loading products...</div>
        ) : error ? (
          <div className="mt-6 text-center text-red-500">{error}</div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                id={product._id}
                name={product.name}
                category={product.category}
                price={product.price}
                image={product.images && product.images.length > 0 ? product.images[0] : ''}
              />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Button variant="outline" size="lg">
            View All Products
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;
