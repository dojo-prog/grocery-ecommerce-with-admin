import { create } from "zustand";
import axios from "../lib/axios";
import { toast, type Id } from "react-toastify";
import type { Product } from "../global";

interface WishlistStoreState {
  wishlistItems: Product[];
  fetchingWishlistItems: boolean;
  adding: string[];
  removing: string[];
  fetchUserWishlistItems: () => Promise<void>;
  addToWishlist: (productId: string) => Promise<Id | void>;
  removeFromWishlist: (productId: string) => Promise<void>;
}

const useWishlistStore = create<WishlistStoreState>((set) => ({
  wishlistItems: [],
  fetchingWishlistItems: false,
  adding: [],
  removing: [],

  fetchUserWishlistItems: async () => {
    set({ fetchingWishlistItems: true });
    try {
      const res = await axios.get("/wishlist");
      set({ wishlistItems: res.data.wishlistItems || [] });
    } catch (error) {
      console.error("fetchUserWishlistItems error:", error);
    } finally {
      set({ fetchingWishlistItems: false });
    }
  },
  addToWishlist: async (productId) => {
    set((state) => ({ adding: [...state.adding, productId] }));

    try {
      const wishlistItems = useWishlistStore.getState().wishlistItems;
      const existing = wishlistItems.find((wi) => wi._id === productId);
      if (existing) return toast.info("Product is already in your wishlist");

      const res = await axios.post(`/wishlist/${productId}`);
      set((state) => ({
        wishlistItems: [...state.wishlistItems, res.data.product],
      }));
      toast.success(res.data.message || "Product added to wishlist");
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Error in adding product to your wishlist. Please try again."
      );
      console.error("addToWishlist error:", error);
    } finally {
      set((state) => ({
        adding: state.adding.filter((wi) => wi !== productId),
      }));
    }
  },
  removeFromWishlist: async (productId) => {
    set((state) => ({ removing: [...state.removing, productId] }));
    try {
      const res = await axios.delete(`/wishlist/${productId}`);
      set((state) => ({
        wishlistItems: state.wishlistItems.filter((wi) => wi._id !== productId),
      }));
      toast.success(res.data.message || "Product removed from wishlist");
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Error in removing product from your wishlist. Please try again."
      );
      console.error("removeFromWishlist error:", error);
    } finally {
      set((state) => ({
        removing: state.removing.filter((wi) => wi !== productId),
      }));
    }
  },
}));

export default useWishlistStore;
