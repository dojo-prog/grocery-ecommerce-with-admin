import { create } from "zustand";
import axios from "../lib/axios";

export interface Category {
  _id: string;
  title: string;
  color: string;
  imageUrl: string;
  imagePublicId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CategoryStoreState {
  categories: Category[] | [];
  fetchingCategories: boolean;
  fetchCategories: () => Promise<void>;
}

const useCategoryStore = create<CategoryStoreState>((set) => ({
  categories: [],
  fetchingCategories: false,

  fetchCategories: async () => {
    set({ fetchingCategories: true });
    try {
      const res = await axios.get("/category");
      set({ categories: res.data.categories });
    } catch (error) {
      console.error("fetchCategories action error:", error);
    }
  },
}));

export default useCategoryStore;
