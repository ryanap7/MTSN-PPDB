import axios from "axios";
import { toast } from "react-hot-toast";
import { create } from "zustand";

export interface RegistrationWave {
  id: number;
  name: string;
  start_date: string;
  end_date: string;
  total_quota: number;
  academic_year: {
    id: number;
    name: string;
  };
  is_active: boolean;
}

interface RegistrationWavesStore {
  registrationWaves: RegistrationWave[];
  fetchRegistrationWaves: () => Promise<void>;
  addRegistrationWave: (data: {
    name: string;
    start_date: string;
    end_date: string;
    total_quota: number;
    academic_year_id?: number;
  }) => Promise<void>;
  updateRegistrationWave: (
    id: number,
    data: {
      name: string;
      start_date: string;
      end_date: string;
      total_quota: number;
      academic_year_id?: number;
    }
  ) => Promise<void>;
  toggleActiveWave: (id: number) => Promise<void>;
  deleteRegistrationWave: (id: number) => Promise<void>;
  fetchQuotaDetails: (waveId: number) => Promise<any[]>;
  saveQuotaDetails: (waveId: number, data: any[]) => Promise<void>;
}

export const useRegistrationWavesStore = create<RegistrationWavesStore>(
  (set, get) => ({
    registrationWaves: [],

    fetchRegistrationWaves: async () => {
      try {
        const response = await axios.get("/api/admin/registration-waves");
        set({ registrationWaves: response.data.data });
      } catch (error) {
        toast.error("Gagal memuat gelombang");
      }
    },

    addRegistrationWave: async (data: {
      name: string;
      start_date: string;
      end_date: string;
      total_quota: number;
      academic_year_id?: number;
    }) => {
      try {
        const res = await axios.post("/api/admin/registration-waves", data);
        set((state) => ({
          registrationWaves: [res.data.data, ...state.registrationWaves],
        }));
        toast.success(res.data.message);
      } catch (error: any) {
        toast.error(error.response?.data?.message);
      }
    },

    updateRegistrationWave: async (id, data) => {
      try {
        const response = await axios.put(
          `/api/admin/registration-waves/${id}`,
          data
        );
        toast.success("Gelombang berhasil diperbarui");

        set((state) => ({
          registrationWaves: state.registrationWaves.map((wave) =>
            wave.id === id ? response.data.data : wave
          ),
        }));
      } catch (error: any) {
        toast.error(
          error.response?.data?.message || "Gagal memperbarui gelombang"
        );
      }
    },

    toggleActiveWave: async (id) => {
      try {
        const response = await axios.patch(
          `/api/admin/registration-waves/${id}/toggle`
        );
        const updatedWave = response.data.data;

        set((state) => ({
          registrationWaves: state.registrationWaves.map((wave) =>
            wave.id === updatedWave.id
              ? { ...wave, is_active: updatedWave.is_active }
              : { ...wave, is_active: false }
          ),
        }));

        toast.success(response.data.message);
      } catch {
        toast.error("Gagal mengubah status");
      }
    },

    fetchQuotaDetails: async (waveId: number) => {
      try {
        const response = await axios.get(
          `/api/admin/registration-waves/${waveId}/quota`
        );
        return response.data.data;
      } catch (error) {
        toast.error("Gagal memuat data kuota");
      }
    },

    saveQuotaDetails: async (waveId: number, data: any[]) => {
      try {
        await axios.post(`/api/admin/registration-waves/${waveId}/quota`, data);
        toast.success("Kuota berhasil disimpan");
      } catch (error: any) {
        toast.error(error.response?.data?.message || "Gagal menyimpan kuota");
      }
    },

    deleteRegistrationWave: async (id) => {
      try {
        await axios.delete(`/api/admin/registration-waves/${id}`);
        set((state) => ({
          registrationWaves: state.registrationWaves.filter(
            (wave) => wave.id !== id
          ),
        }));
        toast.success("Gelombang berhasil dihapus");
      } catch {
        toast.error("Gagal menghapus gelombang");
      }
    },
  })
);
