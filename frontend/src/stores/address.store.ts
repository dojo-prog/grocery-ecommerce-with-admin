import { create } from "zustand";
import axios from "../lib/axios";
import { toast } from "react-toastify";

interface Address {
  _id: string;
  region: string;
  province: string;
  city: string;
  barangay: string;
  streetAdd: string;
  zipCode: string;
}

interface AddressStoreState {
  addresses: Address[];
  selectedAddress: Address | null;
  fetchingUserAddresses: boolean;
  loading: boolean;
  fetchUserAddressses: () => Promise<void>;
  addAddress: (
    address: Record<any, any>,
    closeModal: () => void
  ) => Promise<void>;
  removeAddress: (id: string) => Promise<void>;
  setSelectedAddress: (address: Address | null) => void;
}

const useAddressStore = create<AddressStoreState>((set) => ({
  addresses: [],
  selectedAddress: null,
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
  addAddress: async (address, closeModal) => {
    set({ loading: true });
    try {
      const res = await axios.post("/address", { address });
      set({ addresses: res.data.addresses });
      toast.success(res.data.message || "Address added");
      closeModal();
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
      const res = await axios.delete(`/address/${id}`);
      set((state) => ({
        addresses: state.addresses.filter((a) => a._id !== id),
      }));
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
  setSelectedAddress: (address) => set({ selectedAddress: address }),
}));

export default useAddressStore;
