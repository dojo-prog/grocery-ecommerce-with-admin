import { create } from "zustand";
import type { CouponStoreState } from "../global";
import axios from "../lib/axios";
import { toast } from "react-toastify";

const useCouponStore = create<CouponStoreState>((set) => ({
  coupons: [],
  fetchingUserCoupons: false,
  validating: [],
  selectedCoupon: null,

  fetchUserCoupons: async () => {
    set({ fetchingUserCoupons: true });
    try {
      const res = await axios.get("/coupon");
      set({ coupons: res.data.coupons || [] });
    } catch (error) {
      console.error("fetchUserCoupons action error:", error);
    } finally {
      set({ fetchingUserCoupons: false });
    }
  },
  validateCoupon: async (coupon, closeModal) => {
    set((state) => ({ validating: [...state.validating, coupon.code] }));
    try {
      await axios.post("/coupon/validate", { code: coupon.code });
      set({ selectedCoupon: coupon });
      toast.success("Coupon selected");
      closeModal();
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Something went wrong while validating your coupon."
      );
      console.error("validateCoupon action error:", error);
    } finally {
      set((state) => ({
        validating: state.validating.filter((c) => c !== coupon.code),
      }));
    }
  },
  removeCoupon: async () => {
    try {
      set({ selectedCoupon: null });
      toast.success("Coupon Removed");
    } catch (error) {
      toast.error("Erro in removing Coupon. Please try again");
      console.error("deselectCoupon action error:", error);
    }
  },
}));

export default useCouponStore;
