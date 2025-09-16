import { API_CONFIG } from '@/config/api';

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  images: string[];
  location: string;
  farmer?: string;
  seller?: string;
  originalPrice?: number;
  purchaseDate?: Date;
  isAvailable: boolean;
}

export interface CreateProductData {
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  images: string[];
  location: string;
  farmerId: string;
}

export interface ProductFilters {
  category?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface Order {
  _id: string;
  buyer: {
    _id: string;
    name: string;
    email: string;
    phone: string;
  };
  quantity: number;
  address: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  product: {
    _id: string;
    name: string;
    price: number;
  };
}

export const createProduct = async (data: CreateProductData): Promise<Product> => {
  const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/farmer/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to create product');
  }

  return response.json();
};

export const getFarmerProducts = async (farmerId: string): Promise<Product[]> => {
  const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/farmer/products/${farmerId}`);

  if (!response.ok) {
    throw new Error('Failed to fetch farmer products');
  }

  return response.json();
};

export const getSellerProducts = async (filters?: ProductFilters): Promise<Product[]> => {
  const queryParams = new URLSearchParams();
  
  if (filters) {
    if (filters.category) queryParams.append('category', filters.category);
    if (filters.location) queryParams.append('location', filters.location);
    if (filters.minPrice) queryParams.append('minPrice', filters.minPrice.toString());
    if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice.toString());
  }

  const response = await fetch(
    `${API_CONFIG.BACKEND_API_URL}/api/seller/products?${queryParams.toString()}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }

  return response.json();
};

export const getProducts = async (filters?: {
  category?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
}) => {
  const queryParams = new URLSearchParams();
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });
  }

  const response = await fetch(
    `${API_CONFIG.BACKEND_API_URL}/api/products?${queryParams.toString()}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }

  return response.json();
};

export const updateProduct = async (productId: string, productData: Partial<Product>) => {
  const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/products/${productId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(productData),
  });

  if (!response.ok) {
    throw new Error('Failed to update product');
  }

  return response.json();
};

export async function deleteProduct(productId) {
  const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/products/${productId}`, {
    method: 'DELETE'
  });
  if (!response.ok) {
    throw new Error('Failed to delete product');
  }
  return response.json();
}

export const purchaseProduct = async (
  productId: string,
  buyerId: string,
  quantity: number,
  address: string
): Promise<Order> => {
  try {
    const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/customer/purchase`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ productId, buyerId, quantity, address }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to purchase product');
    }

    const data = await response.json();
    return data.order;
  } catch (error) {
    console.error('Error purchasing product:', error);
    throw error;
  }
};

export const getSellerInventory = async (sellerId: string): Promise<Product[]> => {
  try {
    const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/seller/inventory/${sellerId}`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch inventory');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching inventory:', error);
    throw error;
  }
};

export const getSellerOrders = async (sellerId: string): Promise<Order[]> => {
  try {
    const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/seller/orders/${sellerId}`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch orders');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
};

export const updateOrderStatus = async (orderId: string, status: Order['status']): Promise<Order> => {
  try {
    const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/seller/orders/${orderId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update order status');
    }

    const data = await response.json();
    return data.order;
  } catch (error) {
    console.error('Error updating order status:', error);
    throw error;
  }
};

export const getProduct = async (productId: string): Promise<Product> => {
  try {
    const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/products/${productId}`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch product');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};

export const sellerPurchaseProduct = async (
  productId: string,
  sellerId: string,
  quantity: number
): Promise<Product> => {
  try {
    const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/seller/purchase`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ productId, sellerId, quantity }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to purchase product');
    }

    const data = await response.json();
    return data.product;
  } catch (error) {
    console.error('Error in seller purchase:', error);
    throw error;
  }
};

export const createSellerProduct = async (data: any): Promise<Product> => {
  const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create product');
  return response.json();
}; 