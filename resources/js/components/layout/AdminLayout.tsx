import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  FileText,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Pencil,
  Shield,
  SlidersHorizontal,
  UserCircle,
  Users,
  Wrench,
  X,
} from "lucide-react";
import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useSystemSettingStore } from "../../store/systemSettingStore";

const AdminLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuthStore();
  const { setting } = useSystemSettingStore();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const menuGroups = [
    {
      title: "Menu Utama",
      items: [
        { name: "Beranda", href: "/admin/dashboard", icon: LayoutDashboard },
        { name: "Pendaftar", href: "/admin/applicants", icon: Users },
        { name: "Jadwal PPDB", href: "/admin/schedule", icon: CalendarCheck },
        { name: "Pengumuman", href: "/admin/announcement", icon: Megaphone },
      ],
    },
    {
      title: "Sistem",
      items: [
        { name: "Manajemen Akun", href: "/admin/users", icon: Shield },
        {
          name: "Konfigurasi Sistem",
          href: "/admin/config",
          icon: SlidersHorizontal,
        },
        { name: "Pengaturan", href: "/admin/settings", icon: Wrench },
      ],
    },
    {
      title: "Dokumen",
      items: [
        { name: "Kelola Surat", href: "/admin/letters", icon: FileText },
        { name: "Template Surat", href: "/admin/templates", icon: Pencil },
      ],
    },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white w-64 shadow-lg">
      {/* Logo */}
      <div className="flex items-center justify-center h-20 px-6 border-b">
        <img
          src={setting?.logo}
          alt="Logo Sekolah"
          className="w-14 h-14 object-contain"
        />
      </div>

      {/* User Info */}
      <div className="p-6 border-b bg-gray-50">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
            <UserCircle className="w-6 h-6 text-indigo-700" />
          </div>
          <div className="ml-3">
            <p className="text-base font-semibold text-gray-900">
              {user?.name}
            </p>
            <p className="text-xs text-gray-500">
              {user?.role === "admin" ? "Administrator" : "Calon Siswa"}
            </p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-6 py-4 overflow-y-auto">
        {menuGroups.map((group, i) => (
          <div key={i} className="mb-6">
            <p className="text-xs text-gray-400 font-semibold uppercase mb-2 tracking-wider">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = location.pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? "bg-purple-50 text-purple-700 border-r-2 border-purple-700"
                        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-6 border-t">
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar for desktop */}
      <div className="hidden lg:block fixed inset-y-0 left-0 z-40">
        <SidebarContent />
      </div>

      {/* Sidebar overlay for mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            {/* Sidebar */}
            <motion.div
              key="sidebar"
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-40 bg-white w-64 shadow-lg"
            >
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <div className="lg:hidden p-4 bg-white shadow-sm flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-900">PPDB Admin</h1>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Page Content */}
        <motion.main
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 overflow-y-auto p-6"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
};

export default AdminLayout;
