import { toast } from "react-toastify";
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
  focused: null,
  togglingFeatured: [],
  togglingOffered: [],
  search: "",

  fetchingProducts: false,
  fetchingFeatured: false,
  fetchingTopSellers: false,
  fetchingTopRated: false,
  fetchingTrending: false,
  fetchingRecentlyAdded: false,
  fetchingCategorized: false,
  fetchingProduct: false,
  loading: false,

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
  setFocused: (product) => set({ focused: product }),
  addProduct: async (formData, closeModal) => {
    const { name, description, categoryId, price, stockLevel, image } =
      formData;

    if (Object.values(formData).some((v) => v == null))
      return toast.error("All fields are required");

    set({ loading: true });
    try {
      const res = await axios.post(`/products`, {
        name,
        description,
        categoryId,
        price,
        stockLevel,
        image,
      });
      set((state) => ({ products: [...state.products, res.data.product] }));
      toast.success(res.data.message || "Product created");
      closeModal();
    } catch (error: any) {
      toast.error(error.respnse.data.mmessage);
      console.error("Error in creating product:", error);
    } finally {
      set({ loading: false });
    }
  },
  updateProduct: async (modified, original, closeModal) => {
    if (!modified || !original) return toast.error("Incomplete fields passed");

    set({ loading: true });
    try {
      const res = await axios.put(`/products/${original._id}`, {
        modified,
        original,
      });
      set((state) => ({
        products: state.products.map((p) =>
          p._id === original._id ? res.data.product : p
        ),
      }));
      toast.success(res.data.message || "Product updated");
      closeModal();
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Error updating product. Please refresh and try again."
      );
    } finally {
      set({ loading: false });
    }
  },
  deleteProduct: async (id) => {
    set({ loading: true });
    try {
      const res = await axios.delete(`/products/${id}`);
      set((state) => ({
        products: state.products.filter((p) => p._id !== id),
      }));
      toast.success(res.data.message || "Product deleted");
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Error deleting product. Please refresh and try again."
      );
    } finally {
      set({ loading: false });
    }
  },
  toggleFeatured: async (id) => {
    set((state) => ({ togglingFeatured: [...state.togglingFeatured, id] }));
    try {
      const res = await axios.patch(`/products/feature/${id}`);
      set((state) => ({
        products: state.products.map((p) =>
          p._id === id ? res.data.product : p
        ),
      }));
      toast.success(res.data.message || "Updated product featured state");
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Error updating product featured state. Refresh and try again."
      );
      console.error("Error updating featured state:", error);
    } finally {
      set((state) => ({
        togglingFeatured: state.togglingFeatured.filter((f) => f !== id),
      }));
    }
  },
  toggleOffered: async (id) => {
    set((state) => ({ togglingOffered: [...state.togglingOffered, id] }));
    try {
      const res = await axios.patch(`/products/offer/${id}`);
      set((state) => ({
        products: state.products.map((p) =>
          p._id === id ? res.data.product : p
        ),
      }));
      toast.success(res.data.message || "Updated product offered state");
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Error updating product offered state. Refresh and try again."
      );
      console.error("Error updating offered state:", error);
    } finally {
      set((state) => ({
        togglingOffered: state.togglingOffered.filter((f) => f !== id),
      }));
    }
  },
  setSearch: (query) => set({ search: query }),
}));

export default useProductStore;
