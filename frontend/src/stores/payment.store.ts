import { create } from "zustand";
import axios from "../lib/axios";
import type { CartItem } from "../global";
import { toast, type Id } from "react-toastify";
import useCouponStore from "./coupon.store";
import useCartStore from "./cart.store";
import useAddressStore from "./address.store";

interface PaymentStoreState {
  creatingCheckoutSession: boolean;
  processing: boolean;
  createCheckoutSession: (cartItems: CartItem[]) => Promise<Id | void>;
  checkoutSuccess: (sessionId: string) => Promise<Id | void>;
}

const usePaymentStore = create<PaymentStoreState>((set) => ({
  creatingCheckoutSession: false,
  processing: false,

  createCheckoutSession: async (cartItems) => {
    if (cartItems.length === 0)
      return toast.error("Empty cart. Cannot proceed to checkout.");
    const coupon = useCouponStore.getState().selectedCoupon;
    const selectedAddress = useAddressStore.getState().selectedAddress;

    if (!selectedAddress)
      return toast.info("Please select an address for delivery");

    set({ creatingCheckoutSession: true });
    try {
      const res = await axios.post("payment/checkout-session", {
        cartItems,
        couponCode: coupon?.code,
        addressId: selectedAddress?._id,
      });
      const checkoutUrl = res.data.url;

      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      }
    } catch (error) {
      console.error("createCheckoutSession error:", error);
    } finally {
      set({ creatingCheckoutSession: false });
    }
  },
  checkoutSuccess: async (sessionId) => {
    set({ processing: true });
    try {
      await axios.post("/payment/checkout-success", { sessionId });
      useCartStore.getState().clearCart();
      toast.success("Purchase successful");
    } catch (error) {
      console.error("checkoutSuccess error:", error);
    } finally {
      set({ processing: false });
    }
  },
}));

export default usePaymentStore;
