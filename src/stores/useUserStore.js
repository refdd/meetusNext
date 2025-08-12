// stores/useUserStore.js
import { create } from "zustand";
import axios from "@/lib/axios";
import toast from "react-hot-toast";

export const useUserStore = create((set, get) => ({
  user: null,
  loading: false,
  checkingAuth: true,
  error: null,

  checkAuth: async () => {
    set({ checkingAuth: true, error: null });
    try {
      const { data } = await axios.get("/api/user-info");
      set({ user: data, checkingAuth: false });
      return true;
    } catch {
      set({ user: null, checkingAuth: false });
      return false;
    }
  },

  login: async (email, password) => {
    set({ loading: true });
    try {
      const response = await axios.post("/api/login", {
        email,
        password,
        isEmployee: true,
      });
      // await get().checkAuth();
      set({ user: response.data, loading: false });
      toast.success("Login successful");
    } catch (e) {
      toast.error(e?.response?.data?.error || "Login failed");
      throw e;
    } finally {
      set({ loading: false });
    }
  },

  logout: async () => {
    await axios.post("/api/logout");
    set({ user: null });
    toast.success("Logout successful");
  },
}));
