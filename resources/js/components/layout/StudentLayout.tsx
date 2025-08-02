import {
  CheckCircle,
  CreditCard,
  Download,
  Home,
  LogOut,
  Menu,
  Upload,
  User,
  X,
} from "lucide-react";
import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useStudentStore } from "../../store/studentStore";
import { useSystemSettingStore } from "../../store/systemSettingStore";

const StudentLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuthStore();
  const { setting } = useSystemSettingStore();
  const { registrationStatus } = useStudentStore();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Biodata", href: "/biodata", icon: User },
    { name: "Upload Nilai", href: "/upload-report", icon: Upload },
    { name: "Surat Pendaftaran", href: "/registration-letter", icon: Download },
    { name: "Status", href: "/status", icon: CheckCircle },
    { name: "Kartu Ujian", href: "/exam-card", icon: CreditCard },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "text-emerald-600";
      case "rejected":
        return "text-red-600";
      case "reviewing":
        return "text-yellow-600";
      case "submitted":
        return "text-blue-600";
      default:
        return "text-gray-600";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "accepted":
        return "Diterima";
      case "rejected":
        return "Ditolak";
      case "reviewing":
        return "Direview";
      case "submitted":
        return "Terkirim";
      default:
        return "Draft";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile menu button */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between p-4 bg-white shadow-sm">
          <h1 className="text-xl font-semibold text-gray-900">PPDB System</h1>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div className="lg:flex">
        {/* Sidebar */}
        <div
          className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
          h-screen lg:relative lg:translate-x-0
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        >
          <div className="flex flex-col h-screen overflow-hidden">
            {/* Header */}
            <div className="flex items-center h-16 px-6 bg-blue-600">
              <h1 className="text-xl font-bold text-white">PPDB System</h1>
            </div>

            {/* User info */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">
                    {user?.name}
                  </p>
                  <p
                    className={`text-xs font-medium ${getStatusColor(
                      registrationStatus
                    )}`}
                  >
                    {getStatusText(registrationStatus)}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-6 py-4 space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`
                      flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
                      ${
                        isActive
                          ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700"
                          : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                      }
                    `}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Logout button */}
            <div className="p-6 border-t border-gray-200">
              <button
                onClick={handleLogout}
                className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                <LogOut className="w-5 h-5 mr-3" />
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu overlay */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="absolute inset-0 bg-gray-600 opacity-75"></div>
          </div>
        )}

        {/* Main content */}
        <div className="flex-1 lg:ml-0">
          <main className="p-6 overflow-y-auto max-h-screen">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default StudentLayout;
