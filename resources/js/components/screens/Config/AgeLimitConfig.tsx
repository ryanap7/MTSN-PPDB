import axios from "axios";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useAcademicYearStore } from "../../../store/academicYearStore";
import Input from "../../common/Input";
import LoadingSpinner from "../../common/LoadingSpinner";

interface AgeLimit {
  id?: number;
  min_age: number;
  max_age: number;
  reference_date: string;
  academic_year_id: number;
}

const AgeLimitConfig = () => {
  const [ageLimit, setAgeLimit] = useState<AgeLimit | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { activeAcademicYear, fetchActiveAcademicYear } =
    useAcademicYearStore();

  useEffect(() => {
    fetchActiveAcademicYear();
  }, []);

  useEffect(() => {
    if (activeAcademicYear?.id) {
      fetchAgeLimit();
    }
  }, [activeAcademicYear]);

  const fetchAgeLimit = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get("/api/admin/age-limits");
      const found = res.data.data.find(
        (item: AgeLimit) => item.academic_year_id === activeAcademicYear?.id
      );
      setAgeLimit(found || null);
    } catch (error) {
      toast.error("Gagal mengambil data batas umur");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: keyof AgeLimit, value: any) => {
    setAgeLimit((prev) => ({
      ...(prev || {
        academic_year_id: activeAcademicYear?.id,
        min_age: 0,
        max_age: 0,
        reference_date: "",
      }),
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ageLimit) return;

    if (ageLimit.min_age > ageLimit.max_age) {
      toast.error("Umur minimum tidak boleh lebih besar dari maksimum");
      return;
    }

    try {
      setSubmitting(true);
      if (ageLimit.id) {
        await axios.put(`/api/admin/age-limits/${ageLimit.id}`, ageLimit);
      } else {
        await axios.post("/api/admin/age-limits", ageLimit);
      }

      toast.success("Batas umur berhasil disimpan");
      fetchAgeLimit();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Gagal menyimpan data");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* === HEADER === */}
      <div>
        <h2 className="text-xl font-bold text-gray-900">
          Konfigurasi Batas Umur
        </h2>
        <p className="text-gray-600">
          Atur batas usia minimum dan maksimum untuk peserta sesuai tahun
          ajaran.
        </p>
      </div>

      {/* === TAHUN AJARAN === */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <Input
          label="Tahun Ajaran Aktif"
          name="academic_year"
          value={activeAcademicYear?.year}
          disabled
        />
      </div>

      {/* === FORM KONFIGURASI === */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-white border p-6 rounded-lg shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Umur Minimum"
            type="number"
            value={ageLimit?.min_age || ""}
            onChange={(e) => handleChange("min_age", Number(e.target.value))}
            required
          />
          <Input
            label="Umur Maksimum"
            type="number"
            value={ageLimit?.max_age || ""}
            onChange={(e) => handleChange("max_age", Number(e.target.value))}
            required
          />
          <Input
            label="Tanggal Referensi"
            type="date"
            value={ageLimit?.reference_date || ""}
            onChange={(e) => handleChange("reference_date", e.target.value)}
            required
          />
        </div>

        {!ageLimit && !isLoading && (
          <div className="text-sm text-gray-600 italic">
            Belum ada batas umur untuk tahun ajaran ini. Silakan tambahkan.
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded hover:bg-purple-700 transition duration-200"
          >
            {submitting ? (
              <LoadingSpinner size="sm" className="text-white mr-2" />
            ) : (
              <CheckCircle className="w-5 h-5 mr-2" />
            )}
            Simpan Batas Umur
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default AgeLimitConfig;
