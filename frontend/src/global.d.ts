import type { LucideIcon } from "lucide-react";
import type { ChangeEvent } from "react";
import type { Id } from "react-toastify";

// Inputs
export interface SignUpInputs {
  fname: string;
  lname: string;
  email: string;
  password: string;
  cpassword: string;
}

export interface SignInInputs {
  email: string;
  password: string;
}

// CustomInputs
export interface CustomInputProps {
  label: string;
  type?: string;
  placeholder?: string;
  id: string;
  value: string | number;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
  hidden?: boolean;
  labelStyles?: string;
  inputStyles?: string;
}

// Components
export interface AuthModalProps {
  onClose: () => void;
}

export interface ProfileItemProps {
  title: string;
  Icon: LucideIcon;
  onClick: () => void;
}

export interface CuratedProductListType {
  title: string;
  productsState: keyof ProductStoreState;
  fetchFunction: keyof Pick<
    ProductStoreState,
    | "fetchProducts"
    | "fetchFeatured"
    | "fetchTopSellers"
    | "fetchTopRated"
    | "fetchTrending"
    | "fetchRecentlyAdded"
  >;
  fetchingProducts: boolean;
}

// Model
export interface User {
  id: string;
  fname: string;
  lname: string;
  email: string;
  role: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  imageUrl: string;
  imagePublicId: string;
  categoryId: string;
  price: number;
  rating: number;
  stockLevel: number;
  isFeatured: boolean;
  isOffered: boolean;
  soldCount: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Coupon {
  userId: string;
  code: string;
  discountPercentage: number;
  expirationDate: Date;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// Stores
export interface AuthState {
  user: null | User;
  verifyingUser: boolean;
  loading: boolean;
  verifyUser: () => Promise<void>;
  signUp: (
    formData: SignUpInputs,
    closeModal: () => void
  ) => Promise<Id | undefined>;
  signIn: (
    formData: SignInInputs,
    closeModal: () => void
  ) => Promise<Id | undefined>;
  adminSignIn: (formData: SignInInputs) => void;
  logout: () => Promise<void>;
  refreshAccessToken: () => Promise<void>;
}

export interface ProductStoreState {
  products: Product[] | [];
  categorized: Product[] | [];
  featured: Product[] | [];
  topSellers: Product[] | [];
  topRated: Product[] | [];
  trending: Product[] | [];
  recentlyAdded: Product[] | [];
  product: Product | null;
  focused: Product | null;
  togglingFeatured: string[];
  togglingOffered: string[];
  search: string;

  fetchingProducts: boolean;
  fetchingCategorized: boolean;
  fetchingFeatured: boolean;
  fetchingTopSellers: boolean;
  fetchingTopRated: boolean;
  fetchingTrending: boolean;
  fetchingRecentlyAdded: boolean;
  fetchingProduct: boolean;
  loading: boolean;

  fetchProducts: () => Promise<void>;
  fetchFeatured: () => Promise<void>;
  fetchTopSellers: () => Promise<void>;
  fetchTopRated: () => Promise<void>;
  fetchTrending: () => Promise<void>;
  fetchRecentlyAdded: () => Promise<void>;
  fetchProductsByCategory: (categoryId: string) => Promise<void>;
  fetchProduct: (productId: string) => Promise<void>;
  setFocused: (product: Product | null) => void;
  addProduct: (
    formData: Record<string, string>,
    closeModal: () => void
  ) => Promise<Id | void>;
  updateProduct: (
    modified: Record<string, any>,
    original: Record<string, any>,
    closeModal: () => void
  ) => Promise<Id | void>;
  deleteProduct: (id: string) => Promise<void>;
  toggleFeatured: (id: string) => Promise<void>;
  toggleOffered: (id: string) => Promise<void>;
  setSearch: (query: string) => void;
}

export interface CartStoreState {
  cartItems: CartItem[] | [];
  fetchingUserCartItems: boolean;
  adding: string[];
  removing: string[];
  updatingQty: string[];

  fetchUserCartItems: () => Promise<void>;
  addToCart: (id: string) => Promise<Id | void>;
  removeFromCart: (id: string) => Promise<Id | void>;
  updateQuantity: (id: string, newQty: number) => Promise<Id | void>;
  clearCart: () => Promise<Id | void>;
}

export interface CouponStoreState {
  coupons: Coupon[] | [];
  fetchingUserCoupons: boolean;
  validating: string[];
  selectedCoupon: Coupon | null;
  fetchUserCoupons: () => Promise<void>;
  validateCoupon: (
    coupon: Coupon,
    closeModal: () => void
  ) => Promise<Id | void>;
  removeCoupon: () => Promise<void>;
}
