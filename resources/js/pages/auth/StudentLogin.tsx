import { motion } from "framer-motion";
import { MessageSquare, PhoneCall } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { useAuthStore } from "../../store/authStore";
import { useSystemSettingStore } from "../../store/systemSettingStore";
import { useAcademicYearStore } from "../../store/academicYearStore";

const StudentLogin: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { login, isLoading } = useAuthStore();
  const { setting, fetchSetting } = useSystemSettingStore();
  const { activeAcademicYear, fetchActiveAcademicYear } =
    useAcademicYearStore();

  useEffect(() => {
    fetchSetting();
    fetchActiveAcademicYear();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.username) newErrors.username = "NISN wajib diisi";
    if (!formData.password) newErrors.password = "Kata sandi wajib diisi";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await login(formData.username, formData.password, "student");
      navigate("/dashboard");
    } catch (error) {}
  };

  return (
    <motion.div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        backgroundImage: `url("${
          setting?.login_background ?? "/images/bg-default.jpg"
        }")`,
      }}
    >
      <motion.div
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Judul */}
        <motion.div
          className="text-center"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-gray-800">PPDBM</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mt-1">
            {setting?.school_name}
          </h2>
          <h3 className="text-lg font-medium text-gray-600">
            {activeAcademicYear?.year}
          </h3>
        </motion.div>

        {/* Logo */}
        <motion.div
          className="flex justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <img
            src={setting?.logo}
            alt={setting?.school_name}
            className="h-28 w-28 object-contain"
          />
        </motion.div>

        {/* Keterangan */}
        <motion.p
          className="text-sm text-gray-600 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          Silakan login menggunakan akun yang sudah terdaftar
        </motion.p>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-4"
          autoComplete="off"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          <div>
            <label
              htmlFor="username"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              NISN
            </label>
            <input
              type="text"
              id="username"
              name="username"
              autoComplete="off"
              placeholder="Masukkan NISN"
              value={formData.username}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                errors.username ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.username && (
              <p className="text-xs text-red-600 mt-1">{errors.username}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Kata Sandi
            </label>
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="new-password"
              placeholder="Masukkan kata sandi"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.password && (
              <p className="text-xs text-red-600 mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {isLoading ? (
              <LoadingSpinner size="sm" className="text-white" />
            ) : (
              "Login"
            )}
          </button>
        </motion.form>

        {/* Info Kontak */}
        <motion.div
          className="text-sm text-gray-700 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.4 }}
        >
          <p className="font-semibold">
            Belum memiliki akun? Silakan hubungi kontak di bawah untuk
            mendaftar.
          </p>
          <p className="mt-1">
            <strong>Kontak:</strong> {setting?.contact} (Telepon) /{" "}
            {setting?.whatsapp} (WhatsApp)
          </p>
        </motion.div>

        {/* Tombol Call & WhatsApp */}
        <motion.div
          className="space-y-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <a
            href={`tel:${setting?.contact}`}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition shadow"
          >
            <PhoneCall size={18} /> Hubungi via Telepon
          </a>
          <a
            href={`https://wa.me/${setting?.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white font-medium rounded-full hover:bg-green-600 transition shadow"
          >
            <MessageSquare size={18} /> Chat via WhatsApp
          </a>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default StudentLogin;
