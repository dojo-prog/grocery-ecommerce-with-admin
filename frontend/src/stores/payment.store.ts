import { create } from "zustand";
import axios from "../lib/axios";
import type { CartItem } from "../global";

interface PaymentStoreState {
  creatingCheckoutSession: boolean;
  processing: boolean;
  createCheckoutSession: (cartItems: CartItem[]) => Promise<void>;
  checkoutSuccess: () => Promise<void>;
}

const usePaymentStore = create<PaymentStoreState>((set) => ({
  creatingCheckoutSession: false,
  processing: false,

  createCheckoutSession: async (cartItems) => {
    console.log(cartItems);
    if (cartItems.length === 0) return console.error("No cartitems");

    set({ creatingCheckoutSession: true });
    try {
      const res = await axios.post("payment/checkout-session", { cartItems });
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
  checkoutSuccess: async () => {},
}));

export default usePaymentStore;
