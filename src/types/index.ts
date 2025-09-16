export type UserType = 'FARMER' | 'SELLER' | 'BUYER' | 'OTHER';

export interface User {
  id: string;
  name: string;
  phoneNumber: string;
  userType: UserType;
  region: string;
  language: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type ProductCategory = 'SEEDS' | 'CROPS' | 'TOOLS' | 'FERTILIZERS' | 'OTHER';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  price: number;
  quantity: number;
  sellerId: string;
  location: string;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export interface Order {
  id: string;
  buyerId: string;
  sellerId: string;
  products: {
    productId: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface WeatherAlert {
  id: string;
  type: 'DROUGHT' | 'FLOOD' | 'FROST' | 'SEASON_CHANGE';
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  message: string;
  region: string;
  validFrom: Date;
  validTo: Date;
}

export interface MarketPrice {
  id: string;
  cropName: string;
  price: number;
  unit: string;
  region: string;
  date: Date;
  msp?: number; // Minimum Support Price
}

export interface Notification {
  id: string;
  userId: string;
  type: 'WEATHER' | 'MARKET' | 'ORDER' | 'TIP' | 'SCHEME';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
} 