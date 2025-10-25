export type UserRole = 'user' | 'restaurant' | 'delivery_partner' | 'admin';

export interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  role: UserRole;
  walletBalance: number;
  address?: string;
  latitude?: number;
  longitude?: number;
  createdAt: Date;
  isActive: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  ownerId: string;
  email: string;
  phone: string;
  address: string;
  latitude: number;
  longitude: number;
  description: string;
  image: string;
  rating: number;
  isActive: boolean;
  operatingHours: {
    open: string;
    close: string;
  };
  cuisineTypes: string[];
  createdAt: Date;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
  isAvailable: boolean;
}

export interface DeliveryPartner {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicleType: string;
  vehicleNumber: string;
  isAvailable: boolean;
  isActive: boolean;
  currentLatitude?: number;
  currentLongitude?: number;
  rating: number;
  totalDeliveries: number;
  totalEarnings: number;
  createdAt: Date;
}

export interface Order {
  id: string;
  userId: string;
  restaurantId: string;
  deliveryPartnerId?: string;
  items: {
    menuItemId: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  deliveryFee: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'picked_up' | 'delivered' | 'cancelled';
  deliveryAddress: string;
  deliveryLatitude: number;
  deliveryLongitude: number;
  otp?: string;
  otpVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface WalletTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
}

export interface DeliveryPayment {
  id: string;
  deliveryPartnerId: string;
  orderId: string;
  distance: number;
  amount: number;
  status: 'pending' | 'paid';
  createdAt: Date;
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  message: string;
  isModerated: boolean;
  createdAt: Date;
}

export interface SystemSettings {
  foodModeEnabled: boolean;
  groceryModeEnabled: boolean;
  deliveryModeEnabled: boolean;
  paymentPerKm: number;
  baseDeliveryFee: number;
}
