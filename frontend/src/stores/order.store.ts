import { create } from "zustand";
import type { CartItem } from "../global";
import axios from "../lib/axios";

export interface Order {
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
  allOrders: Order[];
  fetchingUserOrders: boolean;
  fetchingAllOrders: boolean;
  fetchUserOrders: () => Promise<void>;
  fetchAllOrders: () => Promise<void>;
}

const useOrderStore = create<OrderStoreState>((set) => ({
  orders: [],
  allOrders: [],
  fetchingUserOrders: false,
  fetchingAllOrders: false,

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
  fetchAllOrders: async () => {
    set({ fetchingAllOrders: true });
    try {
      const res = await axios.get("/order/all-orders");
      set({ allOrders: res.data.orders || [] });
    } catch (error) {
      console.error("Error fetching all orders:", error);
    } finally {
      set({ fetchingAllOrders: false });
    }
  },
}));

export default useOrderStore;
