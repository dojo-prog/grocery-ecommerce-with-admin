import { toast, type Id } from "react-toastify";
import { create } from "zustand";
import axios from "../lib/axios";

interface User {
  id: string;
  fname: string;
  lname: string;
  email: string;
  role: string;
}

interface SignUpInputs {
  fname: string;
  lname: string;
  email: string;
  password: string;
  cpassword: string;
}

interface SignInInputs {
  email: string;
  password: string;
}

interface AuthState {
  user: null | User;
  verifyingUser: boolean;
  loading: boolean;
  verifyUser: () => Promise<void>;
  signUp: (
    formData: SignUpInputs,
    closeModal: () => void
  ) => Promise<Id | undefined>;
  signIn: (
    formData: SignInInputs,
    closeModal: () => void
  ) => Promise<Id | undefined>;
  logout: () => Promise<void>;
  refreshAccessToken: () => Promise<void>;
}

const useAuthStore = create<AuthState>((set) => ({
  user: null,
  verifyingUser: true,
  loading: false,

  verifyUser: async () => {
    set({ verifyingUser: false });
    try {
      const res = await axios.post("/auth/profile");
      set({ user: res.data.user || null });
    } catch (error: any) {
      console.error("verifyUser action error:", error);
    }
  },

  signUp: async (formData, closeModal) => {
    const { fname, lname, email, password, cpassword } = formData;

    if (!fname || !lname || !email || !password || !cpassword)
      return toast.error("Please provide values to all fields");
    if (password !== cpassword) return toast.error("Passwords does not match");

    set({ loading: true });
    try {
      const res = await axios.post("/auth/signup", {
        fname,
        lname,
        email,
        password,
        cpassword,
      });
      set({ user: res.data.user || null });
      toast.success("Signed-up successfully");
      closeModal();
    } catch (error: any) {
      toast.error(
        error.response.data.message || "Error signing you up. Please try again."
      );
      console.error("signUp action error:", error);
    } finally {
      set({ loading: false });
    }
  },

  signIn: async (formData, closeModal) => {
    const { email, password } = formData;

    if (!email || !password)
      return toast.error("Please provide values to all fields");

    set({ loading: true });
    try {
      const res = await axios.post("/auth/login", { email, password });
      set({ user: res.data.user || null });
      toast.success("Signed-in successfully");
      closeModal();
    } catch (error: any) {
      toast.error(
        error.response.data.message || "Error signing you in. Please try again."
      );
      console.error("signIn action error:", error);
    } finally {
      set({ loading: false });
    }
  },

  logout: async () => {
    try {
      const res = await axios.post("/auth/logout");
      set({ user: null });
      toast.success(res.data.message || "Logout successful");
    } catch (error: any) {
      toast.success(
        error.response.data.message ||
          "Error in logging you out. Please try again."
      );
      console.error("logout action error:", error);
    }
  },

  refreshAccessToken: async () => {
    try {
      await axios.post("/auth/refresh");
    } catch (error: any) {
      toast.error(error.response.data.message);
      console.error("refreshAccessToken action error:", error);
    }
  },
}));

axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (!originalRequest) return Promise.reject(error);

    const status = error?.response?.status;
    const isAuthEndpoint = originalRequest.url.includes("/auth");

    if (isAuthEndpoint) return Promise.reject(error);

    if ((status === 401 || status === 403) && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        await useAuthStore.getState().refreshAccessToken();

        return axios(originalRequest);
      } catch (error) {
        const { user } = useAuthStore.getState();
        if (user) useAuthStore.getState().logout();
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  }
);

export default useAuthStore;
