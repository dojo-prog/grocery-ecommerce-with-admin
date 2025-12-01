import { create } from "zustand";
import type { CartItem } from "../global";
import axios from "../lib/axios";
import { toast, type Id } from "react-toastify";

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
  loading: boolean;
  fetchUserOrders: () => Promise<void>;
  fetchAllOrders: () => Promise<void>;
  elevateOrderStatus: (order: Record<any, any>) => Promise<Id | void>;
}

const useOrderStore = create<OrderStoreState>((set) => ({
  orders: [],
  allOrders: [],
  fetchingUserOrders: false,
  fetchingAllOrders: false,
  loading: false,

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
  elevateOrderStatus: async (order) => {
    if (order.status === "delivered")
      return toast.error("Order already delivered");

    try {
      const res = await axios.patch(`/order/elevate/${order._id}`);
      set((state) => ({
        orders: state.orders.map((o) =>
          o._id === order._id ? res.data.order : o
        ),
      }));
      toast.success(res.data.message || "Order status elevated");
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Error elevating order status. Please refresh and retry."
      );
      console.error("Error elevating order status:", error);
    }
  },
}));

export default useOrderStore;
