export type Role = 'admin' | 'user';

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  address?: Address;
  createdAt?: string;
}

export interface Category {
  _id: string;
  name: string;
  description: string;
  slug: string;
  image?: string;
  productCount?: number;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  category: string; // Category name or ID
  price: number;
  discount: number; // percentage, e.g. 15 for 15%
  stock: number;
  brand: string;
  sku: string;
  images: string[];
  rating: number;
  numReviews: number;
  isAvailable: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Review {
  _id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface CartItem {
  _id: string;
  product: Product;
  quantity: number;
  priceAtAddition: number;
}

export interface Cart {
  _id: string;
  user: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shippingCharge: number;
  discount: number;
  grandTotal: number;
}

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface OrderItem {
  product: Product;
  quantity: number;
  price: number;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user: User | string;
  items: OrderItem[];
  shippingAddress: Address;
  billingAddress?: Address;
  paymentMethod: 'Credit Card' | 'PayPal' | 'Cash on Delivery';
  subtotal: number;
  tax: number;
  shippingCharge: number;
  discount: number;
  totalAmount: number;
  orderStatus: OrderStatus;
  isPaid: boolean;
  paidAt?: string;
  deliveredAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  maxDiscount?: number;
  minSpend?: number;
}

export interface AdminStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  lowStockCount: number;
  ordersByStatus: Record<OrderStatus, number>;
  recentOrders: Order[];
  lowStockProducts: Product[];
}
