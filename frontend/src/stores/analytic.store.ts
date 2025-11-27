import { create } from "zustand";
import axios from "../lib/axios";

interface DailySales {
  date: Date;
  sales: number;
  revenue: number;
}

interface AnalyticStoreState {
  totalsData: Record<any, number> | null;
  dailySalesData: DailySales[];
  fetchingAnalytics: boolean;
  fetchAnalytics: () => Promise<void>;
}

const useAnalyticStore = create<AnalyticStoreState>((set) => ({
  totalsData: null,
  dailySalesData: [],
  fetchingAnalytics: false,

  fetchAnalytics: async () => {
    set({ fetchingAnalytics: true });
    try {
      const res = await axios.get("/analytic");
      set({
        totalsData: res.data.totalsData || null,
        dailySalesData: res.data.dailySalesData || [],
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      set({ fetchingAnalytics: false });
    }
  },
}));

export default useAnalyticStore;
