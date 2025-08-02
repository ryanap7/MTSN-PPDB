import { motion } from "framer-motion";
import {
  Building2,
  CheckCircle,
  Globe,
  Upload as UploadIcon,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Checkbox from "../../components/common/Checkbox";
import FileUpload from "../../components/common/FileUpload";
import Input from "../../components/common/Input";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import Select from "../../components/common/Select";
import Textarea from "../../components/common/Textarea";
import { useSystemSettingStore } from "../../store/systemSettingStore";
import { UploadedFile } from "../../types";

export const fakeFileFromUrl = async (
  url: string,
  name: string,
  type: string
): Promise<File> => {
  const res = await fetch(url);
  const blob = await res.blob();

  return new File([blob], name, {
    type,
    lastModified: new Date().getTime(),
  });
};

const AdminSettings: React.FC = () => {
  const { fetchSetting, updateSetting } = useSystemSettingStore();

  const [form, setForm] = useState({
    schoolName: "",
    address: "",
    contact: "",
    email: "",
    accreditation: "",
    instagram: "",
    facebook: "",
    youtube: "",
    whatsapp: "",
    whatsappActive: true,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = await fetchSetting();
      if (data) {
        setForm({
          schoolName: data.school_name || "",
          address: data.address || "",
          contact: data.contact || "",
          email: data.email || "",
          accreditation: data.accreditation || "",
          instagram: data.instagram || "",
          facebook: data.facebook || "",
          youtube: data.youtube || "",
          whatsapp: data.whatsapp || "",
          whatsappActive: data.whatsapp_active || false,
        });

        const files: UploadedFile[] = [];

        if (data.logo) {
          const file = await fakeFileFromUrl(
            data.logo,
            "Logo.png",
            "image/png"
          );
          files.push({ file, category: "logo" });
        }
        if (data.login_background) {
          const file = await fakeFileFromUrl(
            data.login_background,
            "LoginBackground.png",
            "image/png"
          );
          files.push({ file, category: "login_background" });
        }
        if (data.brochure) {
          const file = await fakeFileFromUrl(
            data.brochure,
            "Brosur.pdf",
            "application/pdf"
          );
          files.push({ file, category: "brochure" });
        }
        if (data.guide) {
          const file = await fakeFileFromUrl(
            data.guide,
            "Panduan.pdf",
            "application/pdf"
          );
          files.push({ file, category: "guide" });
        }

        setUploadedFiles(files);
      }
    };

    load();
  }, [fetchSetting]);

  const handleInputChange = (e: React.ChangeEvent<any>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileUpload = (file: UploadedFile) => {
    setUploadedFiles((prev) => [
      ...prev.filter((f) => f.category !== file.category),
      file,
    ]);
  };

  const handleFileRemove = (category: UploadedFile["category"]) => {
    setUploadedFiles((prev) =>
      prev.filter((file) => file.category !== category)
    );
  };

  const logoFiles = uploadedFiles.filter((f) => f.category === "logo");
  const brochureFiles = uploadedFiles.filter((f) => f.category === "brochure");
  const guideFiles = uploadedFiles.filter((f) => f.category === "guide");
  const backgroundFiles = uploadedFiles.filter(
    (f) => f.category === "login_background"
  );

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const formData = new FormData();

      formData.append("school_name", form.schoolName);
      formData.append("address", form.address);
      formData.append("contact", form.contact);
      formData.append("email", form.email);
      formData.append("accreditation", form.accreditation);
      formData.append("instagram", form.instagram);
      formData.append("facebook", form.facebook);
      formData.append("youtube", form.youtube);
      formData.append("whatsapp", form.whatsapp);
      formData.append("whatsapp_active", form.whatsappActive ? "1" : "0");

      const appendFile = (files: UploadedFile[], key: string) => {
        if (files.length && files[0].file instanceof File) {
          formData.append(key, files[0].file);
        }
      };

      appendFile(logoFiles, "logo");
      appendFile(backgroundFiles, "login_background");
      appendFile(brochureFiles, "brochure");
      appendFile(guideFiles, "guide");

      await updateSetting(formData);
      setUploadedFiles([]);
    } catch (err) {
      toast.error("Gagal menyimpan preferensi");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Preferensi Sistem</h1>
        <p className="text-gray-600">
          Kelola informasi sekolah dan pengaturan berkas sistem.
        </p>
      </div>

      {/* Informasi Sekolah */}
      <motion.div
        className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="flex items-center mb-4">
          <div className="p-2 rounded-full bg-gray-100">
            <Building2 className="w-6 h-6 text-gray-600" />
          </div>
          <div className="ml-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Informasi Sekolah
            </h2>
            <p className="text-sm text-gray-600">
              Isi data umum terkait sekolah Anda.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Nama Sekolah"
            name="schoolName"
            value={form.schoolName}
            onChange={handleInputChange}
          />
          <Input
            label="Nomor Kontak"
            name="contact"
            value={form.contact}
            onChange={handleInputChange}
          />
          <Input
            label="Email Sekolah"
            name="email"
            value={form.email}
            onChange={handleInputChange}
          />
          <Select
            label="Status Akreditasi"
            name="accreditation"
            value={form.accreditation}
            onChange={handleInputChange}
            options={["A", "B", "C", "Belum Terakreditasi"]}
          />
          <Textarea
            label="Alamat Lengkap"
            name="address"
            value={form.address}
            onChange={handleInputChange}
          />
        </div>
      </motion.div>

      {/* Upload Berkas */}
      <motion.div
        className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="flex items-center mb-4">
          <div className="p-2 rounded-full bg-gray-100">
            <UploadIcon className="w-6 h-6 text-gray-600" />
          </div>
          <div className="ml-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Upload Berkas Sistem
            </h2>
            <p className="text-sm text-gray-600">
              Unggah logo, brosur PPDB, dan panduan pendaftaran.
            </p>
          </div>
        </div>

        {/* Upload Logo Sekolah */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-1">
            Logo Sekolah <span className="text-red-500">*</span>
          </h3>
          <p className="text-xs text-gray-500 mb-2">
            Format gambar (JPG/PNG), disarankan rasio 1:1.
          </p>
          <FileUpload
            onFileUpload={handleFileUpload}
            onFileRemove={handleFileRemove}
            uploadedFiles={logoFiles}
            category="logo"
            maxFiles={1}
            acceptedTypes={["jpg", "jpeg", "png"]}
          />
        </div>

        {/* Upload Background Login */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-1">
            Gambar Latar Halaman Login
          </h3>
          <p className="text-xs text-gray-500 mb-2">
            Upload gambar sebagai latar belakang halaman login. Ukuran
            disarankan 1920x1080.
          </p>
          <FileUpload
            onFileUpload={handleFileUpload}
            onFileRemove={handleFileRemove}
            uploadedFiles={uploadedFiles.filter(
              (f) => f.category === "login_background"
            )}
            category="login_background"
            maxFiles={1}
            acceptedTypes={["jpg", "jpeg", "png"]}
          />
        </div>

        {/* Upload Brosur PPDB */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-1">
            Brosur PPDB
          </h3>
          <p className="text-xs text-gray-500 mb-2">
            File PDF yang berisi informasi PPDB (maks 5MB).
          </p>
          <FileUpload
            onFileUpload={handleFileUpload}
            onFileRemove={handleFileRemove}
            uploadedFiles={brochureFiles}
            category="brochure"
            maxFiles={1}
            acceptedTypes={["pdf"]}
          />
        </div>

        {/* Upload Panduan Pendaftaran */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-1">
            Panduan Pendaftaran
          </h3>
          <p className="text-xs text-gray-500 mb-2">
            Panduan teknis pendaftaran untuk calon peserta didik.
          </p>
          <FileUpload
            onFileUpload={handleFileUpload}
            onFileRemove={handleFileRemove}
            uploadedFiles={guideFiles}
            category="guide"
            maxFiles={1}
            acceptedTypes={["pdf"]}
          />
        </div>
      </motion.div>

      {/* Sosial Media */}
      <motion.div
        className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="flex items-center mb-4">
          <div className="p-2 rounded-full bg-gray-100">
            <Globe className="w-6 h-6 text-gray-600" />
          </div>
          <div className="ml-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Media Sosial
            </h2>
            <p className="text-sm text-gray-600">
              Hubungkan sosial media dan pengaturan notifikasi WhatsApp.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Instagram"
            name="instagram"
            value={form.instagram}
            onChange={handleInputChange}
          />
          <Input
            label="Facebook"
            name="facebook"
            value={form.facebook}
            onChange={handleInputChange}
          />
          <Input
            label="YouTube"
            name="youtube"
            value={form.youtube}
            onChange={handleInputChange}
          />
          <Input
            label="Nomor WhatsApp"
            name="whatsapp"
            value={form.whatsapp}
            onChange={handleInputChange}
          />
          <Checkbox
            label="Aktifkan Notifikasi WhatsApp"
            name="whatsappActive"
            checked={form.whatsappActive}
            onChange={handleInputChange}
          />
        </div>
      </motion.div>

      {/* Tombol Simpan */}
      <div className="text-right">
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded hover:bg-purple-700 transition duration-200"
        >
          {isLoading ? (
            <LoadingSpinner size="sm" className="text-white mr-2" />
          ) : (
            <CheckCircle className="w-5 h-5 mr-2" />
          )}
          Simpan Preferensi
        </button>
      </div>
    </motion.div>
  );
};

export default AdminSettings;
