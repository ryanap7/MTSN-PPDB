import { motion } from "framer-motion";
import React from "react";
import Tabs from "../../components/common/Tabs";
import AcademicYearConfig from "../../components/screens/Config/AcademicYearConfig";
import AgeLimitConfig from "../../components/screens/Config/AgeLimitConfig";
import MinScoreConfig from "../../components/screens/Config/MinScoreConfig";
import RegistrationPathConfig from "../../components/screens/Config/RegistrationPathConfig";
import RegistrationWaveConfig from "../../components/screens/Config/RegistrationWaveConfig";

const tabs = [
  { label: "Tahun Ajaran", value: "academic" },
  { label: "Jalur Pendaftaran", value: "path" },
  { label: "Gelombang", value: "wave" },
  { label: "Nilai Minimum", value: "minscore" },
  { label: "Batas Umur", value: "age" },
  { label: "Template Notifikasi", value: "notif" },
];

const AdminConfig: React.FC = () => {
  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Konfigurasi Sistem</h1>
        <p className="text-gray-600">
          Atur pengaturan penting untuk proses penerimaan peserta didik baru.
        </p>
      </div>

      <Tabs
        tabs={tabs}
        content={{
          academic: <AcademicYearConfig />,
          path: <RegistrationPathConfig />,
          wave: <RegistrationWaveConfig />,
          minscore: <MinScoreConfig />,
          age: <AgeLimitConfig />,
          notif: <></>,
          // notif: <NotificationTemplateConfig />,
        }}
      />
    </motion.div>
  );
};

export default AdminConfig;
