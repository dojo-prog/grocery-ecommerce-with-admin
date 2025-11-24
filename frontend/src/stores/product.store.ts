import axios from "../lib/axios";
import { create } from "zustand";

export interface Product {
  _id: string;
  name: string;
  descrption: string;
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

export interface ProductStoreState {
  products: Product[] | [];
  featured: Product[] | [];
  topSellers: Product[] | [];
  topRated: Product[] | [];
  trending: Product[] | [];
  recentlyAdded: Product[] | [];

  fetchingProducts: boolean;
  fetchingFeatured: boolean;
  fetchingTopSellers: boolean;
  fetchingTopRated: boolean;
  fetchingTrending: boolean;
  fetchingRecentlyAdded: boolean;

  fetchProducts: () => Promise<void>;
  fetchFeatured: () => Promise<void>;
  fetchTopSellers: () => Promise<void>;
  fetchTopRated: () => Promise<void>;
  fetchTrending: () => Promise<void>;
  fetchRecentlyAdded: () => Promise<void>;
}

const fetchAndSet = async (
  endpoint: string,
  set: (partial: Partial<ProductStoreState>) => void,
  setState: (data: Product[]) => void,
  loadingKey?: keyof ProductStoreState
) => {
  if (loadingKey) set({ [loadingKey]: true } as any);

  try {
    const res = await axios.get(`/products${endpoint}`);
    setState(res.data.products);
  } catch (error) {
    console.error(`Error fetching ${endpoint}`, error);
  } finally {
    if (loadingKey) set({ [loadingKey]: false } as any);
  }
};

const useProductStore = create<ProductStoreState>((set) => ({
  products: [],
  featured: [],
  topSellers: [],
  topRated: [],
  trending: [],
  recentlyAdded: [],

  fetchingProducts: false,
  fetchingFeatured: false,
  fetchingTopSellers: false,
  fetchingTopRated: false,
  fetchingTrending: false,
  fetchingRecentlyAdded: false,

  fetchProducts: async () => {
    await fetchAndSet(
      "/",
      set,
      (data) => set({ products: data || [] }),
      "fetchingProducts"
    );
  },
  fetchFeatured: async () => {
    await fetchAndSet(
      "/featured",
      set,
      (data) => set({ featured: data || [] }),
      "fetchingFeatured"
    );
  },
  fetchTopSellers: async () => {
    await fetchAndSet(
      "/top-sellers",
      set,
      (data) => set({ topSellers: data || [] }),
      "fetchingTopSellers"
    );
  },
  fetchTopRated: async () => {
    await fetchAndSet(
      "/top-rated",
      set,
      (data) => set({ topRated: data || [] }),
      "fetchingTopRated"
    );
  },
  fetchTrending: async () => {
    await fetchAndSet(
      "/trending",
      set,
      (data) => set({ trending: data || [] }),
      "fetchingTrending"
    );
  },
  fetchRecentlyAdded: async () => {
    await fetchAndSet(
      "/recently-added",
      set,
      (data) => set({ recentlyAdded: data || [] }),
      "fetchingRecentlyAdded"
    );
  },
}));

export default useProductStore;
