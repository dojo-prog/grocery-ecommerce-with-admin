import { create } from "zustand";
import axios from "../lib/axios";
import { toast } from "react-toastify";

export interface Category {
  _id: string;
  title: string;
  name: string;
  color: string;
  imageUrl: string;
  imagePublicId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CategoryStoreState {
  categories: Category[] | [];
  fetchingCategories: boolean;
  loading: boolean;
  fetchCategories: () => Promise<void>;
  addCategory: (
    formData: Record<string, string>,
    closeModal: () => void
  ) => Promise<void>;
  updateCategory: (
    modified: Record<any, any>,
    original: Record<any, any>,
    closeModal: () => void
  ) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
}

const useCategoryStore = create<CategoryStoreState>((set) => ({
  categories: [],
  fetchingCategories: false,
  loading: false,

  fetchCategories: async () => {
    set({ fetchingCategories: true });
    try {
      const res = await axios.get("/category");
      set({ categories: res.data.categories });
    } catch (error) {
      console.error("fetchCategories action error:", error);
    }
  },
  addCategory: async (formData, closeModal) => {
    const { name, title, color, image } = formData;
    set({ loading: true });
    try {
      const res = await axios.post("/category", { name, title, color, image });
      set((state) => ({
        categories: [...state.categories, res.data.category],
      }));
      toast.success(res.data.message || "Category created");
      closeModal();
    } catch (error: any) {
      toast.error(
        error.response.data.message || "Error adding category. Please try again"
      );
      console.error("Error adding category:", error);
    } finally {
      set({ loading: false });
    }
  },
  updateCategory: async (modified, original, closeModal) => {
    set({ loading: true });

    try {
      const res = await axios.put(`/category/${original._id}`, {
        modified,
        original,
      });
      set((state) => ({
        categories: state.categories.map((c) =>
          c._id === original._id ? res.data.category : c
        ),
      }));
      toast.success(res.data.message || "Category modified");
      closeModal();
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Error in updating category. Please try again."
      );
      console.error("Erro in updating category:", error);
    } finally {
      set({ loading: false });
    }
  },
  deleteCategory: async (id) => {
    set({ loading: true });
    try {
      const res = await axios.delete(`/category/${id}`);
      set((state) => ({
        categories: state.categories.filter((c) => c._id !== id),
      }));
      toast.success(res.data.message || "Category deleted");
    } catch (error: any) {
      toast.error(
        error.response.data.message ||
          "Error in deleting category. Please try again."
      );
      console.error("Error in deleting category:", error);
    } finally {
      set({ loading: false });
    }
  },
}));

export default useCategoryStore;
