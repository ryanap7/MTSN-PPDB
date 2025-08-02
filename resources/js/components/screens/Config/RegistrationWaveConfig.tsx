import { AnimatePresence, motion } from "framer-motion";
import { Edit2, PlusCircle, SlidersHorizontal, Trash2 } from "lucide-react";
import moment from "moment";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useAcademicYearStore } from "../../../store/academicYearStore";
import {
  RegistrationWave,
  useRegistrationWavesStore,
} from "../../../store/registrationWavesStore";
import Checkbox from "../../common/Checkbox";
import Input from "../../common/Input";
import LoadingSpinner from "../../common/LoadingSpinner";
import Select from "../../common/Select";
import { useUserStore } from "../../../store/userStore";
import toast from "react-hot-toast";

const RegistrationWaveConfig: React.FC = () => {
  const {
    registrationWaves,
    fetchRegistrationWaves,
    addRegistrationWave,
    updateRegistrationWave,
    deleteRegistrationWave,
    toggleActiveWave,
    fetchQuotaDetails,
    saveQuotaDetails,
  } = useRegistrationWavesStore();
  const { activeAcademicYear, fetchActiveAcademicYear } =
    useAcademicYearStore();
  const { users, fetchUsers } = useUserStore();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalType, setModalType] = useState<
    "add" | "edit" | "delete" | "quota" | null
  >(null);
  const [selectedWave, setSelectedWave] = useState<RegistrationWave | null>(
    null
  );
  const [yearFilter, setYearFilter] = useState("all");
  const [quotaForm, setQuotaForm] = useState<any[]>([]);

  const backdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const academicYears = useMemo(() => {
    const years = users
      .filter((u) => u.role === "student" && u.academicYear)
      .map((u) => u.academicYear as string)
      .sort((a, b) => {
        const [aStart] = a.split("/");
        const [bStart] = b.split("/");
        return parseInt(bStart) - parseInt(aStart);
      });

    const uniqueYears = Array.from(new Set(years));
    return uniqueYears;
  }, [users]);

  const filteredWaves = useMemo(() => {
    return registrationWaves.filter((wave) => {
      const matchYear =
        yearFilter === "all" || wave.academic_year.name === yearFilter;

      return matchYear;
    });
  }, [registrationWaves, yearFilter]);

  const openModal = (
    type: "add" | "edit" | "delete" | "quota",
    wave?: RegistrationWave
  ) => {
    setModalType(type);
    setSelectedWave(wave || null);
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedWave(null);
  };

  const handleOpenQuotaModal = async (wave: RegistrationWave) => {
    const quotaData = await fetchQuotaDetails(wave.id);
    setQuotaForm(quotaData);
    openModal("quota", wave);
  };

  useEffect(() => {
    fetchUsers();
    fetchRegistrationWaves();
    fetchActiveAcademicYear();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        backdropRef.current &&
        e.target instanceof Node &&
        backdropRef.current === e.target
      ) {
        closeModal();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleDelete = async () => {
    if (selectedWave === null) return;
    await deleteRegistrationWave(selectedWave.id);
    closeModal();
  };

  const totalAllocated = React.useMemo(() => {
    return quotaForm.reduce((sum, g) => sum + Number(g.quota || 0), 0);
  }, [quotaForm]);

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Gelombang</h2>
          <p className="text-gray-600">
            Atur kuota dan status aktif untuk setiap gelombang pendaftaran.
          </p>
        </div>

        <button
          onClick={() => openModal("add")}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded hover:bg-purple-700 transition duration-200"
        >
          <PlusCircle className="w-4 h-4 mr-2" /> Tambah
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Status Filter */}
          <Select
            label="Pilih berdasarkan Tahun Ajaran"
            value={yearFilter}
            onChange={(e) => {
              const value = e.target.value === "" ? "all" : e.target.value;
              setYearFilter(value);
            }}
            options={academicYears}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nama
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                  Kuota
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                  Tanggal
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                  Tahun Ajaran
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <AnimatePresence mode="wait">
              <motion.tbody
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-white divide-y divide-gray-200"
              >
                {filteredWaves.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      <div className="flex flex-col items-center space-y-3">
                        <img
                          src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
                          alt="Tidak ada data"
                          className="w-20 h-20 opacity-60"
                        />
                        <p className="text-sm">
                          Belum ada gelombang pendaftaran
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredWaves.map((wave) => (
                    <tr key={wave?.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {wave.name}{" "}
                          <span className="text-xs md:hidden text-green-500">
                            {wave?.is_active ? "(Aktif)" : ""}
                          </span>
                        </div>
                        <div className="block md:hidden text-sm text-gray-500">
                          Kuota: {wave.total_quota}
                        </div>
                        <div className="block md:hidden text-sm text-gray-500">
                          Periode:{" "}
                          {moment(wave?.start_date).format("D MMMM YYYY")} -{" "}
                          {moment(wave?.end_date).format("D MMMM YYYY")}
                        </div>
                        <div className="block md:hidden text-sm text-gray-500">
                          Tahun Ajaran: {wave?.academic_year.name || "-"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                        {wave?.total_quota}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                        {moment(wave?.start_date).format("D MMMM YYYY")} -{" "}
                        {moment(wave?.end_date).format("D MMMM YYYY")}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                        {wave?.academic_year.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                        <Checkbox
                          name={`active-${wave?.id}`}
                          label="Aktifkan"
                          checked={wave?.is_active}
                          onChange={() => toggleActiveWave(wave.id)}
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          title="Atur Kuota per Jalur Pendaftaran"
                          onClick={() => handleOpenQuotaModal(wave)}
                          className="text-sm text-purple-600 hover:underline mr-4"
                        >
                          <SlidersHorizontal className="w-5 h-5 inline-block" />
                        </button>
                        <button
                          title="Edit"
                          onClick={() => openModal("edit", wave)}
                          className="text-sm text-purple-600 hover:underline mr-4"
                        >
                          <Edit2 className="w-5 h-5 inline-block" />
                        </button>
                        <button
                          onClick={() => openModal("delete", wave)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-5 h-5 inline-block" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </motion.tbody>
            </AnimatePresence>
          </table>
        </div>
      </div>

      {/* Modal */}
      {typeof window !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {modalType && (
              <div
                ref={backdropRef}
                className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
              >
                <motion.div
                  ref={modalRef}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-md p-6 w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-lg"
                >
                  {/* Modal Title */}
                  <h3 className="text-lg font-semibold mb-4">
                    {modalType === "add"
                      ? "Tambah Data"
                      : modalType === "edit"
                      ? "Edit Data"
                      : modalType === "quota"
                      ? "Atur Kuota"
                      : "Konfirmasi"}
                  </h3>

                  {modalType === "quota" && selectedWave && (
                    <div>
                      {/* Informasi Gelombang */}
                      <div className="bg-gradient-to-br from-purple-100 to-purple-50 p-4 rounded-lg shadow-sm border mb-6">
                        <h2 className="text-lg font-semibold text-purple-800">
                          Informasi Gelombang
                        </h2>
                        <p className="text-sm text-gray-600">
                          Total Kuota Gelombang:
                        </p>
                        <div className="text-2xl font-bold text-purple-700 mt-1 mb-2">
                          {selectedWave?.total_quota} Siswa
                        </div>

                        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${
                              totalAllocated > selectedWave.total_quota
                                ? "bg-red-500"
                                : "bg-purple-500"
                            }`}
                            style={{
                              width: `${Math.min(
                                (totalAllocated / selectedWave.total_quota) *
                                  100,
                                100
                              )}%`,
                            }}
                          />
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          Telah dialokasikan:{" "}
                          <span className="font-medium text-gray-800">
                            {totalAllocated} / {selectedWave.total_quota}
                          </span>
                        </div>

                        {totalAllocated > selectedWave.total_quota && (
                          <div className="mt-2 text-sm text-red-600 font-medium">
                            ⚠️ Total kuota grup melebihi batas gelombang
                          </div>
                        )}
                      </div>

                      {/* Formulir Kuota */}
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();

                          if (!selectedWave) return;

                          const totalAllocated = quotaForm.reduce(
                            (sum, group) => sum + Number(group.quota || 0),
                            0
                          );

                          if (totalAllocated > selectedWave.total_quota) {
                            toast.error(
                              "Total kuota semua grup melebihi kuota gelombang"
                            );
                            return;
                          }

                          for (const group of quotaForm) {
                            const totalDetail = group.details.reduce(
                              (sum, d) => sum + Number(d.calculated_quota || 0),
                              0
                            );

                            if (totalDetail !== group.quota) {
                              toast.error(
                                `Total kuota jalur dalam grup "${group.group_name}" harus sama dengan kuota grup (${group.quota})`
                              );
                              return;
                            }
                          }

                          await saveQuotaDetails(selectedWave.id, quotaForm);
                          closeModal();
                        }}
                        className="space-y-6"
                      >
                        {quotaForm.map((group, groupIndex) => {
                          const totalUsedQuota = group.details.reduce(
                            (sum, d) => sum + Number(d.calculated_quota || 0),
                            0
                          );
                          return (
                            <div
                              key={groupIndex}
                              className="border border-purple-200 rounded-lg p-4 bg-white shadow-sm"
                            >
                              <div className="flex justify-between items-center mb-3">
                                <h4 className="text-md font-semibold text-purple-700">
                                  {group.group_name}
                                </h4>
                                <input
                                  type="number"
                                  className="w-32 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                                  value={group.quota}
                                  min={0}
                                  onChange={(e) => {
                                    const updated = [...quotaForm];
                                    updated[groupIndex].quota = Number(
                                      e.target.value
                                    );
                                    setQuotaForm(updated);
                                  }}
                                  placeholder="Kuota Grup"
                                />
                              </div>

                              {group.details.map((detail, detailIndex) => (
                                <div
                                  key={detail.id}
                                  className="grid grid-cols-12 items-center gap-4 mb-2"
                                >
                                  <div className="col-span-5 text-gray-700 text-sm">
                                    {detail.path_name}
                                  </div>
                                  <div className="col-span-3">
                                    <input
                                      type="number"
                                      className={`w-full border px-3 py-1.5 text-sm rounded-md focus:outline-none focus:ring-2 ${
                                        detail.calculated_quota > group.quota
                                          ? "border-red-500 focus:ring-red-500"
                                          : "border-gray-300 focus:ring-purple-500"
                                      }`}
                                      value={detail.calculated_quota}
                                      min={0}
                                      onChange={(e) => {
                                        const updated = [...quotaForm];
                                        updated[groupIndex].details[
                                          detailIndex
                                        ].calculated_quota = Number(
                                          e.target.value
                                        );
                                        setQuotaForm(updated);
                                      }}
                                    />
                                  </div>
                                  <div className="col-span-4 text-right text-sm text-gray-500">
                                    {group.quota > 0
                                      ? `${(
                                          (detail.calculated_quota /
                                            group.quota) *
                                          100
                                        ).toFixed(1)}%`
                                      : "0%"}
                                  </div>
                                </div>
                              ))}

                              {totalUsedQuota !== group.quota && (
                                <div className="text-sm text-red-500 mt-2">
                                  ⚠️ Total kuota jalur belum sesuai kuota grup (
                                  {totalUsedQuota} / {group.quota})
                                </div>
                              )}
                            </div>
                          );
                        })}

                        {/* Tombol Aksi */}
                        <div className="flex justify-end gap-2 pt-4">
                          <button
                            type="button"
                            onClick={closeModal}
                            className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200 text-sm"
                          >
                            Batal
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700 text-sm"
                          >
                            Simpan
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                  {/* Form */}
                  {(modalType === "add" || modalType === "edit") && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setIsSubmitting(true);
                        const form = e.currentTarget;
                        const formData = new FormData(form);

                        const newData = {
                          name: formData.get("name") as string,
                          start_date: formData.get("start_date") as string,
                          end_date: formData.get("end_date") as string,
                          total_quota: formData.get(
                            "total_quota"
                          ) as unknown as number,
                          academic_year_id: activeAcademicYear?.id,
                        };
                        if (modalType === "add") {
                          addRegistrationWave(newData).then(() => {
                            setIsSubmitting(false);
                            closeModal();
                          });
                        } else if (modalType === "edit" && selectedWave) {
                          updateRegistrationWave(selectedWave.id, newData).then(
                            () => {
                              setIsSubmitting(false);
                              closeModal();
                            }
                          );
                        }
                      }}
                      className="space-y-4"
                    >
                      <Input
                        label="Nama Gelombang"
                        name="name"
                        defaultValue={selectedWave?.name || ""}
                        placeholder="Contoh: Gelombang 1"
                        required
                      />
                      <Input
                        label="Tanggal Mulai"
                        name="start_date"
                        type="date"
                        defaultValue={selectedWave?.start_date || ""}
                        required
                      />
                      <Input
                        label="Tanggal Selesai"
                        name="end_date"
                        type="date"
                        defaultValue={selectedWave?.end_date || ""}
                        required
                      />
                      <Input
                        label="Kuota Total"
                        name="total_quota"
                        type="number"
                        defaultValue={selectedWave?.total_quota || ""}
                        required
                      />
                      <Input
                        label="Tahun Ajaran Aktif"
                        name="academicYear"
                        defaultValue={activeAcademicYear?.year}
                        disabled
                      />
                      <div className="flex justify-end gap-2 pt-4">
                        <button
                          type="button"
                          onClick={closeModal}
                          className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200 text-sm"
                        >
                          Batal
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700 text-sm"
                        >
                          {isSubmitting ? (
                            <LoadingSpinner size="sm" className="text-white" />
                          ) : (
                            "Simpan"
                          )}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Konfirmasi Hapus */}
                  {modalType === "delete" && (
                    <div className="space-y-4">
                      <p>Yakin ingin menghapus gelombang ini?</p>
                      <div className="flex justify-end gap-2 mt-6">
                        <button
                          onClick={closeModal}
                          className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200 text-sm"
                        >
                          Batal
                        </button>
                        <button
                          onClick={handleDelete}
                          className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 text-sm"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </motion.div>
  );
};

export default RegistrationWaveConfig;
