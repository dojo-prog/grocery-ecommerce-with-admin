import { create } from "zustand";
import type { CartItem } from "../global";
import axios from "../lib/axios";

interface Order {
  _id: string;
  userId: string;
  customerName: string;
  deliveryAddress: string;
  status: string;
  products: CartItem[];
  baseTotal: number;
  couponDiscountPct: number;
  totalAmount: number;
  stripeSessionId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface OrderStoreState {
  orders: Order[];
  fetchingUserOrders: boolean;
  fetchUserOrders: () => Promise<void>;
}

const useOrderStore = create<OrderStoreState>((set) => ({
  orders: [],
  fetchingUserOrders: false,

  fetchUserOrders: async () => {
    set({ fetchingUserOrders: true });
    try {
      const res = await axios.get("/order");
      set({ orders: res.data.orders || [] });
    } catch (error) {
      console.error("fethUserOrders error:", error);
    } finally {
      set({ fetchingUserOrders: false });
    }
  },
}));

export default useOrderStore;
