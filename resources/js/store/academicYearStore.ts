import toast from "react-hot-toast";
import { create } from "zustand";
import axios from "../lib/axiosInstance";

export interface AcademicYear {
  id: number;
  year: string;
  is_active: boolean;
}

interface AcademicYearStore {
  academicYears: AcademicYear[];
  activeAcademicYear: AcademicYear | null;
  isLoading: boolean;

  fetchAcademicYears: () => Promise<void>;
  fetchActiveAcademicYear: () => Promise<void>;
  addAcademicYear: (data: { year: string }) => Promise<void>;
  deleteAcademicYear: (id: number) => Promise<void>;
  setActiveYear: (id: number) => Promise<void>;
}

export const useAcademicYearStore = create<AcademicYearStore>((set) => ({
  academicYears: [],
  activeAcademicYear: null,
  isLoading: false,

  fetchAcademicYears: async () => {
    set({ isLoading: true });
    try {
      const response = await axios.get("/api/admin/academic-years");
      set({
        academicYears: response.data.data,
        isLoading: false,
      });
    } catch (error: any) {
      toast.error("Gagal memuat data tahun ajaran");
      set({ isLoading: false });
    }
  },

  fetchActiveAcademicYear: async () => {
    try {
      const response = await axios.get("/api/admin/academic-years/active");
      set({ activeAcademicYear: response.data.data });
    } catch (error: any) {
      toast.error("Gagal memuat tahun ajaran aktif");
    }
  },

  addAcademicYear: async (data) => {
    try {
      const response = await axios.post("/api/admin/academic-years", data);
      toast.success("Tahun ajaran berhasil ditambahkan");
      set((state) => ({
        academicYears: [response.data.data, ...state.academicYears],
      }));
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Gagal menambahkan data");
    }
  },

  deleteAcademicYear: async (id) => {
    try {
      await axios.delete(`/api/admin/academic-years/${id}`);
      toast.success("Tahun ajaran berhasil dihapus");
      set((state) => ({
        academicYears: state.academicYears.filter((y) => y.id !== id),
      }));
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Gagal menghapus data");
    }
  },

  setActiveYear: async (id) => {
    try {
      const response = await axios.patch(
        `/api/admin/academic-years/${id}/activate`
      );

      toast.success(response.data.message);
      set({ academicYears: response.data.data });
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal mengubah status tahun ajaran"
      );
    }
  },
}));
