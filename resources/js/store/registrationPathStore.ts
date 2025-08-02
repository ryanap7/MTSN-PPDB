import { create } from "zustand";
import toast from "react-hot-toast";
import axios from "../lib/axiosInstance";

export interface RegistrationPath {
  id: number;
  name: string;
  group: string;
  is_active: boolean;
}

interface RegistrationPathStore {
  registrationPaths: RegistrationPath[];
  isLoading: boolean;

  fetchRegistrationPaths: () => Promise<void>;
  addRegistrationPath: (data: {
    name: string;
    group?: string;
  }) => Promise<void>;
  deleteRegistrationPath: (id: number) => Promise<void>;
  toggleActivePath: (id: number) => Promise<void>;
}

export const useRegistrationPathStore = create<RegistrationPathStore>(
  (set) => ({
    registrationPaths: [],
    isLoading: false,

    fetchRegistrationPaths: async () => {
      set({ isLoading: true });
      try {
        const response = await axios.get("/api/admin/registration-paths");
        set({
          registrationPaths: response.data.data,
          isLoading: false,
        });
      } catch (error: any) {
        toast.error("Gagal memuat jalur pendaftaran");
        set({ isLoading: false });
      }
    },

    addRegistrationPath: async (data) => {
      try {
        const response = await axios.post(
          "/api/admin/registration-paths",
          data
        );

        toast.success(response.data.message);

        set((state) => ({
          registrationPaths: [response.data.data, ...state.registrationPaths],
        }));
      } catch (error: any) {
        const message =
          error?.response?.data?.message ||
          "Gagal menambahkan jalur pendaftaran";
        toast.error(message);
      }
    },

    deleteRegistrationPath: async (id) => {
      try {
        await axios.delete(`/api/admin/registration-paths/${id}`);
        toast.success("Jalur pendaftaran berhasil dihapus");
        set((state) => ({
          registrationPaths: state.registrationPaths.filter((p) => p.id !== id),
        }));
      } catch (error: any) {
        toast.error(error.response?.data?.message || "Gagal menghapus jalur");
      }
    },

    toggleActivePath: async (id) => {
      try {
        const response = await axios.patch(
          `/api/admin/registration-paths/${id}/toggle`
        );
        toast.success(response.data.message);
        set((state) => ({
          registrationPaths: state.registrationPaths.map((p) =>
            p.id === id ? { ...p, is_active: response.data.data.is_active } : p
          ),
        }));
      } catch (error: any) {
        toast.error(error.response?.data?.message || "Gagal mengubah status");
      }
    },
  })
);
