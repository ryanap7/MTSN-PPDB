import { AnimatePresence, motion } from "framer-motion";
import { Edit2, PlusCircle, Trash2 } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import { useAcademicYearStore } from "../../store/academicYearStore";
import { useAuthStore } from "../../store/authStore";
import { useUserStore } from "../../store/userStore";

interface User {
  id: number;
  name: string;
  email?: string;
  nisn?: string;
  role: "admin" | "student";
  academicYear?: string;
}

const ITEMSPERPAGE = 5;

const AdminUserManagement: React.FC = () => {
  const backdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"admin" | "student">("student");
  const [yearFilter, setYearFilter] = useState("all");
  const [modalType, setModalType] = useState<"add" | "edit" | "delete" | null>(
    null
  );
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [page, setPage] = useState(1);

  const authUser = useAuthStore((state) => state.user);
  const { users, fetchUsers, addUser, updateUser, deleteUser } = useUserStore();
  const { activeAcademicYear, fetchActiveAcademicYear } =
    useAcademicYearStore();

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

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchRole = user.role === activeTab;
      const matchYear =
        activeTab === "student"
          ? yearFilter === "all" || user.academicYear === yearFilter
          : true;
      const identity = activeTab === "student" ? user.nisn : user.email;
      const matchSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        (identity || "").toLowerCase().includes(search.toLowerCase());
      return matchRole && matchYear && matchSearch;
    });
  }, [users, activeTab, yearFilter, search]);

  const totalPages = Math.ceil(filteredUsers.length / ITEMSPERPAGE);
  const paginatedUsers = filteredUsers.slice(
    (page - 1) * ITEMSPERPAGE,
    page * ITEMSPERPAGE
  );

  const openModal = (type: "add" | "edit" | "delete", user?: User) => {
    setModalType(type);
    setSelectedUser(user || null);
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedUser(null);
  };

  useEffect(() => {
    fetchUsers();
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

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manajemen Akun</h1>
          <p className="text-gray-600">
            Pengaturan akun dan peran pengguna aplikasi
          </p>
        </div>

        <div>
          <button
            onClick={() => openModal("add")}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded hover:bg-purple-700 transition duration-200"
          >
            <PlusCircle className="w-4 h-4 mr-2" /> Tambah
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {["student", "admin"].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab as "admin" | "student");
                setPage(1);
                setSearch("");
                setYearFilter("all");
              }}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab
                  ? "border-purple-500 text-purple-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              {tab === "student" ? "Siswa" : "Admin"}
            </button>
          ))}
        </nav>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <Input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Cari nama atau ${
              activeTab === "student" ? "NISN" : "Email"
            }...`}
          />

          {/* Status Filter */}
          {activeTab === "student" && (
            <Select
              value={yearFilter}
              onChange={(e) => {
                const value = e.target.value === "" ? "all" : e.target.value;
                setYearFilter(value);
                setPage(1);
              }}
              options={academicYears}
            />
          )}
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
                  {activeTab === "student" ? "NISN" : "Email"}
                </th>
                {activeTab === "student" && (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    Tahun Ajaran
                  </th>
                )}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <AnimatePresence mode="wait">
              <motion.tbody
                key={`page-${page}-${activeTab}-${yearFilter}-${search}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-white divide-y divide-gray-200"
              >
                {paginatedUsers.length === 0 ? (
                  <motion.tr>
                    <td
                      colSpan={activeTab === "student" ? 4 : 3}
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      <div className="flex flex-col items-center justify-center space-y-3 animate-fade-in">
                        <img
                          src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
                          alt="Tidak ada data"
                          className="w-20 h-20 opacity-60"
                        />
                        <p className="text-sm text-gray-500">
                          Tidak ada data ditemukan
                        </p>
                      </div>
                    </td>
                  </motion.tr>
                ) : (
                  paginatedUsers.map((user) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {user.name}
                        </div>
                        <div className="block md:hidden text-sm text-gray-500">
                          {activeTab === "student" ? user.nisn : user.email}
                        </div>
                        {activeTab === "student" && (
                          <div className="block md:hidden text-sm text-gray-500">
                            Tahun Ajaran: {user.academicYear || "-"}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                        <div className="text-sm font-medium text-gray-900">
                          {activeTab === "student" ? user.nisn : user.email}
                        </div>
                      </td>
                      {activeTab === "student" && (
                        <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                          <div className="text-sm font-medium text-gray-900">
                            {user.academicYear || "-"}
                          </div>
                        </td>
                      )}

                      {/* Aksi */}
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          title="Edit"
                          onClick={() => openModal("edit", user)}
                          className="text-sm text-purple-600 hover:underline mr-4"
                        >
                          <Edit2 className="w-5 h-5 inline-block" />
                        </button>
                        {!(
                          activeTab === "admin" && user.id === authUser?.id
                        ) && (
                          <button
                            title="Hapus"
                            onClick={() => openModal("delete", user)}
                            className="text-sm text-red-500 hover:underline"
                          >
                            <Trash2 className="w-5 h-5 inline-block" />
                          </button>
                        )}
                      </td>
                    </motion.tr>
                  ))
                )}
              </motion.tbody>
            </AnimatePresence>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-4 flex justify-between items-center text-sm text-gray-700">
          <span>
            Menampilkan {(page - 1) * ITEMSPERPAGE + 1} -{" "}
            {Math.min(page * ITEMSPERPAGE, filteredUsers.length)} dari{" "}
            {filteredUsers.length} data
          </span>
          <div className="flex justify-center items-center space-x-2">
            <button
              onClick={() => setPage(1)}
              disabled={page === 1}
              className="w-10 h-10 rounded-md bg-white border border-gray-300 text-gray-500 hover:bg-gray-100 disabled:opacity-40 shadow-sm"
            >
              &laquo;
            </button>
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="w-10 h-10 rounded-md bg-white border border-gray-300 text-gray-500 hover:bg-gray-100 disabled:opacity-40 shadow-sm"
            >
              &lsaquo;
            </button>
            <div className="w-16 h-10 rounded-md border border-purple-200 bg-purple-50 flex items-center justify-center text-purple-600 font-medium shadow-sm">
              {page} / {totalPages}
            </div>
            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="w-10 h-10 rounded-md bg-white border border-gray-300 text-gray-500 hover:bg-gray-100 disabled:opacity-40 shadow-sm"
            >
              &rsaquo;
            </button>
            <button
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
              className="w-10 h-10 rounded-md bg-white border border-gray-300 text-gray-500 hover:bg-gray-100 disabled:opacity-40 shadow-sm"
            >
              &raquo;
            </button>
          </div>
        </div>
      )}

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
                  className="bg-white rounded-md p-6 w-full max-w-md shadow-lg relative"
                >
                  <h3 className="text-lg font-semibold mb-4">
                    {modalType === "add" && "Tambah Pengguna"}
                    {modalType === "edit" && "Edit Pengguna"}
                    {modalType === "delete" && "Konfirmasi"}
                  </h3>

                  {/* Tambah/Edit Form */}
                  {(modalType === "add" || modalType === "edit") && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const form = e.currentTarget;
                        const formData = new FormData(form);

                        const newUser = {
                          name: formData.get("name") as string,
                          email:
                            activeTab === "admin"
                              ? (formData.get("email") as string)
                              : undefined,
                          nisn:
                            activeTab === "student"
                              ? (formData.get("nisn") as string)
                              : undefined,
                          academicYear:
                            activeTab === "student"
                              ? (activeAcademicYear?.year as string)
                              : undefined,
                          password: formData.get("password") as string,
                          role: activeTab,
                        };

                        if (modalType === "add") {
                          addUser(newUser).then(() => closeModal());
                        } else if (modalType === "edit" && selectedUser) {
                          updateUser(selectedUser.id, newUser).then(() =>
                            closeModal()
                          );
                        }
                      }}
                      className="space-y-4"
                    >
                      <Input
                        label="Nama"
                        name="name"
                        type="text"
                        defaultValue={selectedUser?.name || ""}
                        placeholder="Masukkan nama"
                        required
                      />

                      {activeTab === "admin" ? (
                        <>
                          <Input
                            label="Email"
                            name="email"
                            type="email"
                            defaultValue={selectedUser?.email || ""}
                            placeholder="Masukkan email"
                            required
                          />
                          <Input
                            label="Kata Sandi"
                            name="password"
                            type="password"
                            defaultValue={selectedUser?.email || ""}
                            placeholder={
                              modalType === "edit"
                                ? "Kosongkan jika tidak ingin mengubah"
                                : "Masukkan password"
                            }
                            required={modalType === "add"}
                            autoComplete="new-password"
                          />
                        </>
                      ) : (
                        <>
                          <Input
                            label="NISN"
                            name="nisn"
                            type="text"
                            defaultValue={selectedUser?.nisn || ""}
                            placeholder="Masukkan NISN"
                            required
                          />
                          <Input
                            label="Tahun Ajaran"
                            name="academicYear"
                            defaultValue={activeAcademicYear?.year || ""}
                            required
                            disabled
                          />
                          <Input
                            label="Kata Sandi"
                            name="password"
                            type="password"
                            defaultValue={selectedUser?.email || ""}
                            placeholder={
                              modalType === "edit"
                                ? "Kosongkan jika tidak ingin mengubah"
                                : "Masukkan password"
                            }
                            required={modalType === "add"}
                            autoComplete="new-password"
                          />
                        </>
                      )}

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
                          {modalType === "add" ? "Tambah" : "Simpan"}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Konfirmasi Hapus */}
                  {modalType === "delete" && selectedUser && (
                    <div className="space-y-4">
                      <p>
                        Yakin ingin menghapus pengguna{" "}
                        <span className="font-semibold">
                          {selectedUser.name}
                        </span>
                        ?
                      </p>
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={closeModal}
                          className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200 text-sm"
                        >
                          Batal
                        </button>
                        <button
                          onClick={() => {
                            if (selectedUser) {
                              deleteUser(selectedUser.id).then(() =>
                                closeModal()
                              );
                            }
                          }}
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

export default AdminUserManagement;
