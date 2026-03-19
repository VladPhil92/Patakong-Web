export type Locale = "es" | "en";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  featured: boolean;
  available: boolean;
  extras?: ProductExtra[];
}

export interface ProductExtra {
  id: string;
  name: string;
  price: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  extras: ProductExtra[];
  subtotal: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  deliveryType: DeliveryType;
  deliveryAddress?: string;
  pickupLocation?: string;
  paymentMethod: PaymentMethod;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  extras: ProductExtra[];
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "ready"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type DeliveryType = "delivery" | "pickup";

export type PaymentMethod = "cash" | "card" | "stripe";

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  addresses: Address[];
  loyaltyPoints: number;
  loyaltyLevel: LoyaltyLevel;
  createdAt: string;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  details?: string;
  city: string;
  isDefault: boolean;
}

export type LoyaltyLevel = "bronze" | "silver" | "gold" | "vip";

export interface LoyaltyReward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  type: "discount" | "free_product" | "free_delivery";
  value: number;
  productId?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  lat: number;
  lng: number;
}
