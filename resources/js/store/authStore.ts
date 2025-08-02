import toast from "react-hot-toast";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import axios from "../lib/axiosInstance";
import { User } from "./userStore";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (
    username: string,
    password: string,
    role: "student" | "admin"
  ) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (username, password, role) => {
        set({ isLoading: true });
        try {
          const response = await axios.post(`/api/login/${role}`, {
            username,
            password,
          });

          const { user, token } = response.data;

          localStorage.setItem("auth_token", token);
          axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          });

          toast.success(`Selamat datang, ${user.name}!`);
        } catch (error: any) {
          set({ isLoading: false });
          toast.error(error.response?.data?.message || "Gagal login");
          throw error;
        }
      },

      logout: async () => {
        try {
          await axios.post("/api/logout");
        } finally {
          localStorage.removeItem("auth_token");
          delete axios.defaults.headers.common["Authorization"];

          set({ user: null, isAuthenticated: false });
          toast.success("Berhasil logout");
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
