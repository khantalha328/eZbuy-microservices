/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  rating: number;
  reviewsCount: number;
  image: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  items: { title: string; price: number; quantity: number }[];
  status: string;
}

export interface User {
  email: string;
  name: string;
  shippingAddress?: string;
  orderHistory?: Order[];
}

// Initial Mock Products
export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    title: "SuperSound Wireless Headphones",
    price: 149,
    description: "Experience premium, high-quality audio with advanced active noise cancellation (ANC), plush memory foam earcups, and a 40-hour battery life.",
    category: "Electronics",
    rating: 4.5,
    reviewsCount: 128,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    stock: 15,
  },
  {
    id: 2,
    title: "Amoled Smart Watch Series 7",
    price: 299,
    description: "Keep track of your health with an advanced fitness tracker, real-time heart rate monitoring, sleep analysis, and customize watch faces with its vibrant always-on AMOLED display.",
    category: "Electronics",
    rating: 4.8,
    reviewsCount: 84,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    stock: 10,
  },
  {
    id: 3,
    title: "Ultra Slim UltraBook 14\"",
    price: 899,
    description: "Powered by an Intel Core i7 processor, 16GB RAM, and 512GB NVMe SSD, this ultra-slim laptop boasts a breathtaking 4K borderless infinity display.",
    category: "Electronics",
    rating: 4.6,
    reviewsCount: 45,
    image: "https://images.unsplash.com/photo-1496181130204-755241544e35?w=600&auto=format&fit=crop&q=80",
    stock: 5,
  },
  {
    id: 4,
    title: "Classic Leather Jacket",
    price: 199,
    description: "Upgrade your style with this classic leather jacket made from 100% genuine premium leather. Built with high-quality metal zippers and comfortable quilted inner lining.",
    category: "Fashion",
    rating: 4.4,
    reviewsCount: 67,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80",
    stock: 8,
  },
  {
    id: 5,
    title: "Running Mesh Sneakers",
    price: 79,
    description: "Engineered mesh upper delivers lightweight support and optimal breathability, paired with responsive cushioning to power your daily runs.",
    category: "Fashion",
    rating: 4.2,
    reviewsCount: 110,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
    stock: 20,
  },
  {
    id: 6,
    title: "Espresso Maker Machine",
    price: 249,
    description: "Become your own home barista! High-pressure 15-bar pump system brews rich espresso, topped with a milk frothing wand for velvety cappuccinos.",
    category: "Home & Kitchen",
    rating: 4.7,
    reviewsCount: 92,
    image: "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=600&auto=format&fit=crop&q=80",
    stock: 12,
  },
  {
    id: 7,
    title: "Stainless Steel Cookware Set",
    price: 129,
    description: "Premium stainless steel 10-piece set includes frying pans, saucepans, and stockpots with tempered glass lids. Optimized for induction, gas, and electric cooktops.",
    category: "Home & Kitchen",
    rating: 4.3,
    reviewsCount: 55,
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=80",
    stock: 18,
  },
  {
    id: 8,
    title: "Ergonomic Yoga Mat",
    price: 29,
    description: "Non-slip eco-friendly yoga mat with alignment lines. Extra thick 6mm cushioning protects your joints during intense routines. Includes carrying strap.",
    category: "Sports",
    rating: 4.6,
    reviewsCount: 210,
    image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600&auto=format&fit=crop&q=80",
    stock: 30,
  },
  {
    id: 9,
    title: "Adjustable Dumbbells Set",
    price: 159,
    description: "Space-saving adjustable weights ranging from 5 lbs to 52.5 lbs per dumbbell. Designed with a simple dial turn selection mechanism for quick weight adjustments.",
    category: "Sports",
    rating: 4.8,
    reviewsCount: 135,
    image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=600&auto=format&fit=crop&q=80",
    stock: 7,
  },
];

// Helper to safely load from localstorage (runs client-side only)
const safeGetItem = (key: string) => {
  if (typeof window !== "undefined") {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  }
  return null;
};

const safeSetItem = (key: string, data: any) => {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.error("Local storage error:", e);
    }
  }
};

// 1. Cart Slice
interface CartState {
  items: CartItem[];
  wishlist: number[]; // Product IDs
}

const initialCartState: CartState = {
  items: safeGetItem("ezbuy_cart") || [],
  wishlist: safeGetItem("ezbuy_wishlist") || [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState: initialCartState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ product: Product; quantity: number }>) => {
      const { product, quantity } = action.payload;
      const existing = state.items.find((item) => item.product.id === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({ product, quantity });
      }
      safeSetItem("ezbuy_cart", state.items);
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.product.id !== action.payload);
      safeSetItem("ezbuy_cart", state.items);
    },
    updateQuantity: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((item) => item.product.id === id);
      if (item) {
        item.quantity = Math.max(1, quantity);
      }
      safeSetItem("ezbuy_cart", state.items);
    },
    clearCart: (state) => {
      state.items = [];
      safeSetItem("ezbuy_cart", state.items);
    },
    toggleWishlist: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      if (state.wishlist.includes(id)) {
        state.wishlist = state.wishlist.filter((wId) => wId !== id);
      } else {
        state.wishlist.push(id);
      }
      safeSetItem("ezbuy_wishlist", state.wishlist);
    },
  },
});

// 2. Auth Slice
interface AuthState {
  currentUser: User | null;
}

const initialAuthState: AuthState = {
  currentUser: safeGetItem("ezbuy_user") || null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState: initialAuthState,
  reducers: {
    loginUser: (state, action: PayloadAction<{ email: string; name: string }>) => {
      state.currentUser = {
        email: action.payload.email,
        name: action.payload.name,
        shippingAddress: "123 Main St, Islamabad, Pakistan",
        orderHistory: [],
      };
      safeSetItem("ezbuy_user", state.currentUser);
    },
    signupUser: (state, action: PayloadAction<{ email: string; name: string }>) => {
      state.currentUser = {
        email: action.payload.email,
        name: action.payload.name,
        shippingAddress: "",
        orderHistory: [],
      };
      safeSetItem("ezbuy_user", state.currentUser);
    },
    updateAddress: (state, action: PayloadAction<string>) => {
      if (state.currentUser) {
        state.currentUser.shippingAddress = action.payload;
        safeSetItem("ezbuy_user", state.currentUser);
      }
    },
    addOrderToHistory: (state, action: PayloadAction<Order>) => {
      if (state.currentUser) {
        if (!state.currentUser.orderHistory) {
          state.currentUser.orderHistory = [];
        }
        state.currentUser.orderHistory.unshift(action.payload);
        safeSetItem("ezbuy_user", state.currentUser);
      }
    },
    logoutUser: (state) => {
      state.currentUser = null;
      if (typeof window !== "undefined") {
        localStorage.removeItem("ezbuy_user");
      }
    },
  },
});

// 3. Products Slice
interface ProductsState {
  catalog: Product[];
  selectedCategory: string;
  searchQuery: string;
}

const initialProductsState: ProductsState = {
  catalog: MOCK_PRODUCTS,
  selectedCategory: "All Categories",
  searchQuery: "",
};

export const productsSlice = createSlice({
  name: "products",
  initialState: initialProductsState,
  reducers: {
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, toggleWishlist } = cartSlice.actions;
export const { loginUser, signupUser, updateAddress, addOrderToHistory, logoutUser } = authSlice.actions;
export const { setSelectedCategory, setSearchQuery } = productsSlice.actions;
