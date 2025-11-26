import { create } from "zustand";
import useAuthStore from "./auth.store";
import axios from "../lib/axios";
import { toast } from "react-toastify";
import type { CartStoreState } from "../global";

const useCartStore = create<CartStoreState>((set) => ({
  cartItems: [],
  fetchingUserCartItems: false,
  adding: [],
  removing: [],
  updatingQty: [],

  fetchUserCartItems: async () => {
    if (!useAuthStore.getState().user) return;
    set({ fetchingUserCartItems: true });
    try {
      const res = await axios.get("/cart");
      set({ cartItems: res.data.cartItems });
    } catch (error) {
      console.error("fetchUserCartItems error:", error);
    } finally {
      set({ fetchingUserCartItems: false });
    }
  },
  addToCart: async (id) => {
    if (!useAuthStore.getState().user)
      return toast.error("Sign-in to add items to your cart");

    set((state) => ({ adding: [...state.adding, id] }));
    try {
      const res = await axios.post(`/cart/${id}`);
      set((state) => ({ cartItems: [...state.cartItems, res.data.crartItem] }));
      toast.success(res.data.message);
    } catch (error: any) {
      toast.error(
        `${error.response.data.message}. Please reload page and try again` ||
          "Error adding product to cart. Please reload page and try again."
      );
      console.error("addToCart action error:", error);
    } finally {
      set((state) => ({ adding: state.adding.filter((a) => a !== id) }));
    }
  },
  removeFromCart: async (id) => {
    set((state) => ({ removing: [...state.removing, id] }));
    try {
      const res = await axios.delete(`/cart/${id}`);
      set((state) => ({
        cartItems: state.cartItems.filter((ci) => ci._id !== id),
      }));
      toast.success(res.data.message || "Product removed from cart");
    } catch (error: any) {
      toast.error(
        `${error.response.data.message}. Please reload page and try again` ||
          "Error removing product to cart. Please reload page and try again."
      );
      console.error("removeFromCart action error:", error);
    } finally {
      set((state) => ({ removing: state.removing.filter((d) => d !== id) }));
    }
  },
  updateQuantity: async (id, quantity) => {
    set((state) => ({ updatingQty: [...state.updatingQty, id] }));
    try {
      const res = await axios.patch(`/cart/${id}`, { quantity });
      if (quantity === 0) {
        set((state) => ({
          cartItems: state.cartItems.filter((ci) => ci._id !== id),
        }));
        toast.success("Product removed from cart");
      } else {
        set((state) => ({
          cartItems: state.cartItems.map((ci) =>
            ci._id === id ? { ...ci, quantity: quantity } : ci
          ),
        }));
        toast.success(res.data.message);
      }
    } catch (error: any) {
      toast.error(
        `${error.response.data.message}. Please reload page and try again` ||
          "Error updating product quantity. Please reload page and try again."
      );
      console.error("updateQuantity action error:", error);
    } finally {
      set((state) => ({
        updatingQty: state.updatingQty.filter((uq) => uq !== id),
      }));
    }
  },
  clearCart: async () => {
    try {
      const res = await axios.put("/cart/clear");
      set({ cartItems: res.data.cartItems || [] });
    } catch (error) {
      console.error("clearCart action error:", error);
    }
  },
}));

export default useCartStore;
