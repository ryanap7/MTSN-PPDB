import { CheckCircle, PlusCircle, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import Input from "../../common/Input";
import Select from "../../common/Select";
import { motion } from "framer-motion";
import { useAcademicYearStore } from "../../../store/academicYearStore";
import LoadingSpinner from "../../common/LoadingSpinner";
import {
  MinimumScore,
  useMinimumScoreStore,
} from "../../../store/minimumScoreStore";

const SEMESTERS = [
  { label: "Semester I", value: "I" },
  { label: "Semester II", value: "II" },
];

const CLASSES = ["7", "8", "9"];

const MinScoreConfig = () => {
  const { fetchScores, scores, setScores, saveScores, isLoading } =
    useMinimumScoreStore();

  const { activeAcademicYear, fetchActiveAcademicYear } =
    useAcademicYearStore();

  useEffect(() => {
    fetchActiveAcademicYear();
  }, []);

  useEffect(() => {
    if (activeAcademicYear) {
      fetchScores(activeAcademicYear.id);
    }
  }, [activeAcademicYear]);

  const handleAddScore = () => {
    const newScore: MinimumScore = {
      subject: "",
      class: "7",
      semester: "I",
      minimum_score: 70,
    };

    setScores([...scores, newScore]);
  };

  const handleRemoveScore = (index: number) => {
    const updated = [...scores];
    updated.splice(index, 1);
    setScores(updated);
  };

  const handleChange = (
    index: number,
    field: keyof MinimumScore,
    value: string | number
  ) => {
    const updated = [...scores];
    (updated[index][field] as any) = value;
    setScores(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await saveScores(activeAcademicYear?.id!, scores);
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-gray-900">
          Konfigurasi Nilai Minimum
        </h2>
        <p className="text-gray-600">
          Atur nilai minimum untuk setiap mata pelajaran, kelas, dan semester
          sesuai tahun ajaran aktif.
        </p>
      </div>

      {/* === Select Tahun Ajaran === */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <Input
          label="Tahun Ajaran"
          name="academic_year"
          value={activeAcademicYear?.year}
          disabled
        />
      </div>

      {/* === Form Nilai Minimum === */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {scores.map((item, index) => (
          <div
            key={index}
            className="bg-white border p-4 rounded-lg shadow-sm grid grid-cols-12 gap-3 items-center"
          >
            <div className="col-span-3">
              <Input
                name={`subject-${index}`}
                placeholder="Nama Mata Pelajaran"
                value={item.subject}
                onChange={(e) => handleChange(index, "subject", e.target.value)}
                required
              />
            </div>
            <div className="col-span-2">
              <Select
                value={item.class}
                options={CLASSES.map((c) => ({
                  label: `Kelas ${c}`,
                  value: c,
                }))}
                onChange={(e) => handleChange(index, "class", e.target.value)}
              />
            </div>
            <div className="col-span-2">
              <Select
                value={item.semester}
                options={SEMESTERS}
                onChange={(e) =>
                  handleChange(index, "semester", e.target.value)
                }
              />
            </div>
            <div className="col-span-3">
              <Input
                type="number"
                name={`minimum_score-${index}`}
                value={item.minimum_score}
                onChange={(e) =>
                  handleChange(index, "minimum_score", parseInt(e.target.value))
                }
                required
              />
            </div>
            <div className="col-span-2 text-right">
              <button
                type="button"
                onClick={() => handleRemoveScore(index)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 className="w-5 h-5 inline" />
              </button>
            </div>
          </div>
        ))}

        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={handleAddScore}
            className="flex items-center gap-2 text-purple-600 hover:underline"
          >
            <PlusCircle className="w-5 h-5" />
            Tambah Nilai Minimum
          </button>

          <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded hover:bg-purple-700 transition duration-200">
            {isLoading ? (
              <LoadingSpinner size="sm" className="text-white mr-2" />
            ) : (
              <CheckCircle className="w-5 h-5 mr-2" />
            )}
            Simpan Konfigurasi
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default MinScoreConfig;
