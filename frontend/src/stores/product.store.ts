import type { Product, ProductStoreState } from "../global";
import axios from "../lib/axios";
import { create } from "zustand";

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
  categorized: [],
  product: null,

  fetchingProducts: false,
  fetchingFeatured: false,
  fetchingTopSellers: false,
  fetchingTopRated: false,
  fetchingTrending: false,
  fetchingRecentlyAdded: false,
  fetchingCategorized: false,
  fetchingProduct: false,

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
  fetchProductsByCategory: async (categoryId) => {
    await fetchAndSet(
      `/category/${categoryId}`,
      set,
      (data) => set({ categorized: data || [] }),
      "fetchingCategorized"
    );
  },
  fetchProduct: async (productId) => {
    set({ fetchingProduct: true });
    try {
      const res = await axios.get(`/products/${productId}`);
      set({ product: res.data.product });
    } catch (error) {
      console.error("fetchProduct action error:", error);
    } finally {
      set({ fetchingProduct: false });
    }
  },
}));

export default useProductStore;
