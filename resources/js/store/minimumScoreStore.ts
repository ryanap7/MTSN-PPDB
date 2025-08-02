import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

export interface MinimumScore {
  id?: number;
  subject: string;
  class: string;
  semester: "I" | "II";
  minimum_score: number;
}

interface MinimumScoreState {
  scores: MinimumScore[];
  isLoading: boolean;
  fetchScores: (academicYearId: number) => Promise<void>;
  saveScores: (academicYearId: number, data: MinimumScore[]) => Promise<void>;
  setScores: (scores: MinimumScore[]) => void;
}

export const useMinimumScoreStore = create<MinimumScoreState>((set) => ({
  scores: [],
  isLoading: false,

  fetchScores: async (academicYearId) => {
    try {
      set({ isLoading: true });
      const res = await axios.get(
        `/api/admin/minimum-score?academic_year_id=${academicYearId}`
      );
      set({ scores: res.data.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      toast.error(error.response?.data?.message);
    }
  },

  saveScores: async (academicYearId, data) => {
    try {
      set({ isLoading: true });
      await axios.post("/api/admin/minimum-score/bulk", {
        academic_year_id: academicYearId,
        items: data,
      });
      toast.success("Nilai minimum berhasil disimpan");
      set({ isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      toast.error(error.response?.data?.message);
    }
  },

  setScores: (scores) => set({ scores }),
}));
