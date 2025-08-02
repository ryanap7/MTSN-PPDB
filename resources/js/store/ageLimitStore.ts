import { create } from "zustand";
import axios from "axios";
import { toast } from "react-hot-toast";

export interface AgeLimit {
  id: number;
  academic_year_id: number;
  min_age: number;
  max_age: number;
  reference_date: string;
}

interface AgeLimitStore {
  ageLimits: AgeLimit[];
  fetchAgeLimits: () => Promise<void>;
  createAgeLimit: (data: Omit<AgeLimit, "id">) => Promise<void>;
  updateAgeLimit: (id: number, data: Partial<AgeLimit>) => Promise<void>;
  deleteAgeLimit: (id: number) => Promise<void>;
}

export const useAgeLimitStore = create<AgeLimitStore>((set, get) => ({
  ageLimits: [],

  fetchAgeLimits: async () => {
    try {
      const res = await axios.get("/api/admin/age-limits");
      set({ ageLimits: res.data.data });
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal mengambil batas umur"
      );
    }
  },

  createAgeLimit: async (data) => {
    try {
      const res = await axios.post("/api/admin/age-limits", data);
      set((state) => ({
        ageLimits: [res.data.data, ...state.ageLimits],
      }));
      toast.success("Batas umur berhasil ditambahkan");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal menambahkan batas umur"
      );
    }
  },

  updateAgeLimit: async (id, data) => {
    try {
      const res = await axios.put(`/api/admin/age-limits/${id}`, data);
      set((state) => ({
        ageLimits: state.ageLimits.map((item) =>
          item.id === id ? res.data.data : item
        ),
      }));
      toast.success("Batas umur berhasil diperbarui");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal memperbarui batas umur"
      );
    }
  },

  deleteAgeLimit: async (id) => {
    try {
      await axios.delete(`/api/admin/age-limits/${id}`);
      set((state) => ({
        ageLimits: state.ageLimits.filter((item) => item.id !== id),
      }));
      toast.success("Batas umur berhasil dihapus");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal menghapus batas umur"
      );
    }
  },
}));
