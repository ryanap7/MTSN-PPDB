import toast from "react-hot-toast";
import { create } from "zustand";
import axios from "../lib/axiosInstance";

export interface User {
  id: number;
  name: string;
  email?: string;
  nisn?: string;
  role: "student" | "admin";
  academicYear?: string;
}

interface UserStore {
  users: User[];
  isLoading: boolean;

  fetchUsers: (params?: {
    role?: "admin" | "student";
    search?: string;
    academicYear?: string;
  }) => Promise<void>;

  addUser: (user: Partial<User> & { password: string }) => Promise<void>;
  updateUser: (id: number, user: Partial<User>) => Promise<void>;
  deleteUser: (id: number) => Promise<void>;
}

export const useUserStore = create<UserStore>((set) => ({
  users: [],
  isLoading: false,

  fetchUsers: async (params = {}) => {
    set({ isLoading: true });
    try {
      const response = await axios.get("/api/admin/users", { params });
      set({ users: response.data.data.data, isLoading: false });
    } catch (error: any) {
      toast.error("Gagal mengambil data pengguna");
      set({ isLoading: false });
    }
  },

  addUser: async (data) => {
    try {
      const response = await axios.post("/api/admin/users", data);
      toast.success("Pengguna berhasil ditambahkan");
      set((state) => ({
        users: [response.data.data, ...state.users],
      }));
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Gagal menambah pengguna");
    }
  },

  updateUser: async (id, data) => {
    try {
      const response = await axios.put(`/api/admin/users/${id}`, data);
      toast.success("Pengguna berhasil diperbarui");
      set((state) => ({
        users: state.users.map((u) => (u.id === id ? response.data.data : u)),
      }));
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal memperbarui pengguna"
      );
    }
  },

  deleteUser: async (id) => {
    try {
      await axios.delete(`/api/admin/users/${id}`);
      toast.success("Pengguna berhasil dihapus");
      set((state) => ({
        users: state.users.filter((u) => u.id !== id),
      }));
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Gagal menghapus pengguna");
    }
  },
}));
