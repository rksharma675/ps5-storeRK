import type { Product } from "../lib/types";

const API_BASE_URL = "https://ps5-storerk-backend.onrender.com/api";
const FALLBACK_PRODUCT_IMAGE =
  "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=1400&q=80";
const USER_STORAGE_KEY = "ps5User";

type ApiProduct = Partial<Product> & {
  _id?: string;
  imageUrl?: string;
  images?: string[];
};

// Helper function to get auth token
const getAuthToken = (): string | null => localStorage.getItem("authToken");

// Helper function to set auth token
export const setAuthToken = (token: string): void => localStorage.setItem("authToken", token);

// Helper function to remove auth token
export const removeAuthToken = (): void => localStorage.removeItem("authToken");
export const setStoredUser = (user: { fullName?: string; email?: string } | null): void => {
  if (!user) {
    localStorage.removeItem(USER_STORAGE_KEY);
    return;
  }
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
};
export const getStoredUser = (): { fullName?: string; email?: string } | null => {
  const rawUser = localStorage.getItem(USER_STORAGE_KEY);
  if (!rawUser) return null;
  try {
    return JSON.parse(rawUser);
  } catch {
    return null;
  }
};

// Helper function for API calls with auth
const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    const apiError: Error & { response?: { data: { message: string } } } = new Error(
      error.message || error.error || `HTTP ${response.status}`
    );
    apiError.response = {
      data: { message: error.message || error.error || "Request failed" },
    };
    throw apiError;
  }

  return response.json();
};

export const normalizeProduct = (product: ApiProduct): Product => {
  const resolvedImage =
    product.image ||
    product.imageUrl ||
    product.images?.[0] ||
    FALLBACK_PRODUCT_IMAGE;

  return {
    id: product.id || product._id || "",
    name: product.name || "DualSense Controller",
    description: product.description || "Premium PS5 DualSense controller",
    price: Number(product.price ?? 0),
    color: product.color || "White",
    image: resolvedImage,
    rating: Number(product.rating ?? 4.5),
    reviews: Number(product.reviews ?? 0),
    stock: Number(product.stock ?? 0),
    features: product.features || [],
  };
};

// ==================== AUTHENTICATION ====================

export const authAPI = {
  // Register new user
  register: async (data: { fullName: string; email: string; password: string }) => {
    const response = await fetchWithAuth('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    if (response.success && response.data.token) {
      setAuthToken(response.data.token);
      setStoredUser(response.data.user || null);
    }
    
    return response;
  },

  // Login user
  login: async (data: { email: string; password: string }) => {
    const response = await fetchWithAuth('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    if (response.success && response.data.token) {
      setAuthToken(response.data.token);
      setStoredUser(response.data.user || null);
    }
    
    return response;
  },

  // Get current user
  getMe: async () => {
    return fetchWithAuth('/auth/me');
  },

  // Update profile
  updateProfile: async (data: { fullName?: string; phone?: string; addresses?: any[] }) => {
    return fetchWithAuth('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  // Logout
  logout: () => {
    removeAuthToken();
    setStoredUser(null);
  },
};

// ==================== PRODUCTS ====================

export const productsAPI = {
  // Get all products with filters
  getAll: async (params?: {
    color?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
    page?: number;
    limit?: number;
    search?: string;
  }) => {
    const queryParams = new URLSearchParams();
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const queryString = queryParams.toString();
    return fetchWithAuth(`/products${queryString ? `?${queryString}` : ''}`);
  },

  // Get featured products
  getFeatured: async () => {
    return fetchWithAuth('/products/featured');
  },

  // Get single product by ID
  getById: async (id: string) => {
    return fetchWithAuth(`/products/${id}`);
  },

  // Create product (Admin only)
  create: async (data: any) => {
    return fetchWithAuth('/products', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Update product (Admin only)
  update: async (id: string, data: any) => {
    return fetchWithAuth(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  // Delete product (Admin only)
  delete: async (id: string) => {
    return fetchWithAuth(`/products/${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== CART ====================

export const cartAPI = {
  // Get user's cart
  get: async () => {
    return fetchWithAuth('/cart');
  },

  // Add item to cart
  addItem: async (productId: string, quantity: number = 1) => {
    return fetchWithAuth('/cart/items', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    });
  },

  // Update item quantity
  updateItem: async (productId: string, quantity: number) => {
    return fetchWithAuth(`/cart/items/${productId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  },

  // Remove item from cart
  removeItem: async (productId: string) => {
    return fetchWithAuth(`/cart/items/${productId}`, {
      method: 'DELETE',
    });
  },

  // Clear cart
  clear: async () => {
    return fetchWithAuth('/cart', {
      method: 'DELETE',
    });
  },
};

// ==================== ORDERS ====================

export const ordersAPI = {
  // Create new order
  create: async (data: {
    items: any[];
    shippingInfo: any;
    paymentMethod: string;
    pricing: any;
    notes?: string;
  }) => {
    return fetchWithAuth('/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Get user's orders
  getAll: async () => {
    return fetchWithAuth('/orders');
  },

  // Get single order by ID
  getById: async (id: string) => {
    return fetchWithAuth(`/orders/${id}`);
  },

  // Update order status (Admin only)
  updateStatus: async (id: string, data: { orderStatus: string; trackingNumber?: string }) => {
    return fetchWithAuth(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
};

// ==================== HEALTH CHECK ====================

export const healthCheck = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return response.ok;
  } catch (error) {
    return false;
  }
};

export default {
  auth: authAPI,
  products: productsAPI,
  cart: cartAPI,
  orders: ordersAPI,
  healthCheck,
};
