import { create } from "zustand";
import axios from "../lib/axios";
import { toast } from "react-toastify";

interface Address {
  region: string;
  province: string;
  city: string;
  barangay: string;
  streetAdd: string;
  zipCode: string;
}

interface AddressStoreState {
  addresses: Address[];
  fetchingUserAddresses: boolean;
  loading: boolean;
  fetchUserAddressses: () => Promise<void>;
  addAddress: (address: Address) => Promise<void>;
  removeAddress: (id: string) => Promise<void>;
}

const useAddressStore = create<AddressStoreState>((set) => ({
  addresses: [],
  fetchingUserAddresses: false,
  loading: false,
  fetchUserAddressses: async () => {
    set({ fetchingUserAddresses: true });
    try {
      const res = await axios.get("/address");
      set({ addresses: res.data.addresses || [] });
    } catch (error) {
      console.log("Error fetching user addresses:", error);
    } finally {
      set({ fetchingUserAddresses: false });
    }
  },
  addAddress: async (address) => {
    set({ loading: true });
    try {
      const res = await axios.post("/address", address);
      set({ addresses: res.data.addresses });
      toast.success(res.data.message || "Address added");
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Error adding address. Please refresh and retry."
      );
      console.error("Error adding address:", error);
    } finally {
      set({ loading: false });
    }
  },
  removeAddress: async (id) => {
    set({ loading: true });
    try {
      const res = await axios.post(`/address/${id}`);
      set({ addresses: res.data.addresses });
      toast.success(res.data.message || "Address removed");
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Error removing address. Please refresh and retry."
      );
      console.error("Error removing address:", error);
    } finally {
      set({ loading: false });
    }
  },
}));

export default useAddressStore;
