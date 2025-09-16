import { API_CONFIG } from '@/config/api';

export interface Order {
  _id: string;
  product: {
    _id: string;
    name: string;
    price: number;
    quantity: number;
  };
  buyer: string;
  seller: string;
  farmer: string;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderData {
  productId: string;
  quantity: number;
  sellerId: string;
  farmerId: string;
}

export const createOrder = async (data: CreateOrderData): Promise<Order> => {
  const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to create order');
  }

  return response.json();
};

export const getSellerOrders = async (sellerId: string): Promise<Order[]> => {
  const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/orders/seller/${sellerId}`);

  if (!response.ok) {
    throw new Error('Failed to fetch orders');
  }

  return response.json();
};

export const updateOrderStatus = async (orderId: string, status: Order['status']): Promise<Order> => {
  const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/orders/${orderId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    throw new Error('Failed to update order status');
  }

  return response.json();
}; 