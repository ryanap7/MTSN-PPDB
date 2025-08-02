import toast from "react-hot-toast";
import { create } from "zustand";
import axios from "../lib/axiosInstance";

export interface SystemSetting {
  school_name?: string;
  address?: string;
  contact?: string;
  email?: string;
  accreditation?: "A" | "B" | "C" | "Belum Terakreditasi";
  instagram?: string;
  facebook?: string;
  youtube?: string;
  whatsapp?: string;
  whatsapp_active: boolean;
  logo?: string;
  login_background?: string;
  brochure?: string;
  guide?: string;
}

interface SystemSettingStore {
  setting: SystemSetting | null;
  isLoading: boolean;

  fetchSetting: () => Promise<SystemSetting | null>;
  updateSetting: (data: FormData) => Promise<void>;
}

export const useSystemSettingStore = create<SystemSettingStore>((set) => ({
  setting: null,
  isLoading: false,

  fetchSetting: async () => {
    set({ isLoading: true });
    try {
      const response = await axios.get("/api/settings");
      const data: SystemSetting = response.data.data;
      set({ setting: data, isLoading: false });
      return data;
    } catch (error: any) {
      toast.error("Gagal mengambil pengaturan");
      set({ isLoading: false });
      return null;
    }
  },

  updateSetting: async (formData: FormData) => {
    set({ isLoading: true });
    try {
      const response = await axios.post(
        "/api/admin/settings/update",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      toast.success(response.data.message || "Pengaturan berhasil disimpan");
      set({ setting: response.data.data, isLoading: false });
    } catch (error: any) {
      const message =
        error.response?.data?.message || "Gagal memperbarui pengaturan";
      toast.error(message);
      set({ isLoading: false });
    }
  },
}));
