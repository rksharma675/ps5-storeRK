// Product interface for MongoDB schema
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  color: string;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  features: string[];
}

// Cart item interface
export interface CartItem {
  product: Product;
  quantity: number;
}

// Order interface for MongoDB schema
export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  status: string;
  createdAt: Date;
}

// Shipping address interface
export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}
