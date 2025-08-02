import { AnimatePresence, motion } from "framer-motion";
import { PlusCircle, Trash2 } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useRegistrationPathStore } from "../../../store/registrationPathStore";
import Checkbox from "../../common/Checkbox";
import Input from "../../common/Input";
import LoadingSpinner from "../../common/LoadingSpinner";
import { createPortal } from "react-dom";

const RegistrationPathConfig: React.FC = () => {
  const {
    registrationPaths,
    fetchRegistrationPaths,
    addRegistrationPath,
    deleteRegistrationPath,
    toggleActivePath,
  } = useRegistrationPathStore();

  const [inputValue, setInputValue] = useState("");
  const [groupValue, setGroupValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalType, setModalType] = useState<"add" | "delete" | null>(null);
  const [pathToDelete, setPathToDelete] = useState<number | null>(null);

  const backdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchRegistrationPaths();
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

  const openModal = (type: "add" | "delete", pathId?: number) => {
    setModalType(type);
    if (type === "delete" && pathId !== undefined) {
      setPathToDelete(pathId);
    }
  };

  const closeModal = () => {
    setModalType(null);
    setInputValue("");
    setGroupValue("");
    setPathToDelete(null);
  };

  const handleAdd = async () => {
    if (!inputValue.trim()) return;
    setIsSubmitting(true);
    try {
      await addRegistrationPath({ name: inputValue, group: groupValue });
      closeModal();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (pathToDelete === null) return;
    await deleteRegistrationPath(pathToDelete);
    closeModal();
  };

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
          <h2 className="text-xl font-bold text-gray-900">Jalur Pendaftaran</h2>
          <p className="text-gray-600">
            Atur dan aktifkan jalur yang digunakan dalam proses seleksi.
          </p>
        </div>

        <button
          onClick={() => openModal("add")}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded hover:bg-purple-700 transition duration-200"
        >
          <PlusCircle className="w-4 h-4 mr-2" /> Tambah
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nama Jalur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Grup
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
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
                {registrationPaths.length === 0 ? (
                  <motion.tr>
                    <td colSpan={4} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center space-y-3">
                        <img
                          src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
                          alt="Tidak ada data"
                          className="w-20 h-20 opacity-60"
                        />
                        <p className="text-sm text-gray-500">
                          Belum ada jalur pendaftaran
                        </p>
                      </div>
                    </td>
                  </motion.tr>
                ) : (
                  registrationPaths.map((path) => (
                    <motion.tr
                      key={path.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                        {path.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                        {path.group ?? "-"}
                      </td>
                      <td className="px-6 py-4">
                        <Checkbox
                          name={`active-${path.id}`}
                          label="Aktifkan"
                          checked={path.is_active}
                          onChange={() => toggleActivePath(path.id)}
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          title="Hapus"
                          onClick={() => openModal("delete", path.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-5 h-5 inline-block" />
                        </button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </motion.tbody>
            </AnimatePresence>
          </table>
        </div>
      </div>

      {/* Modal Tambah / Hapus */}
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
                  className="bg-white rounded-md p-6 w-full max-w-md shadow-lg"
                >
                  {/* Modal Title */}
                  <h3 className="text-lg font-semibold mb-4">
                    {modalType === "add" ? "Tambah Data" : "Konfirmasi"}
                  </h3>

                  {/* Modal Tambah */}
                  {modalType === "add" && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleAdd();
                      }}
                      className="space-y-4"
                    >
                      <Input
                        label="Nama Jalur"
                        name="path"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Contoh: Zonasi, Afirmasi"
                        required
                      />
                      <Input
                        label="Grup"
                        name="group"
                        value={groupValue}
                        onChange={(e) => setGroupValue(e.target.value)}
                        placeholder="Contoh: Reguler"
                      />
                      <div className="flex justify-end gap-2 pt-2">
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
                          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 text-sm"
                        >
                          {isSubmitting ? (
                            <LoadingSpinner size="sm" className="text-white" />
                          ) : (
                            "Tambah"
                          )}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Modal Hapus */}
                  {modalType === "delete" && pathToDelete !== null && (
                    <div className="space-y-4">
                      <p>
                        Yakin ingin menghapus jalur{" "}
                        <span className="font-semibold">
                          {
                            registrationPaths.find((p) => p.id === pathToDelete)
                              ?.name
                          }
                        </span>
                        ?
                      </p>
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

export default RegistrationPathConfig;
