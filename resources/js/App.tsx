import React from "react";
import { Toaster } from "react-hot-toast";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";

// Layouts
import ProtectedRoute from "./components/common/ProtectedRoute";
import AdminLayout from "./components/layout/AdminLayout";
import StudentLayout from "./components/layout/StudentLayout";

// Auth Pages
import AdminLogin from "./pages/auth/AdminLogin";
import Login from "./pages/auth/StudentLogin";

// Student Pages
import Biodata from "./pages/student/Biodata";
import Dashboard from "./pages/student/Dashboard";
import ExamCard from "./pages/student/ExamCard";
import RegistrationLetter from "./pages/student/RegistrationLetter";
import Status from "./pages/student/Status";
import UploadReport from "./pages/student/UploadReport";

// Admin Pages
import AdminAnnouncement from "./pages/admin/AdminAnnouncement";
import AdminApplicantDetail from "./pages/admin/AdminApplicantDetail";
import AdminApplicants from "./pages/admin/AdminApplicants";
import AdminConfig from "./pages/admin/AdminConfig";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLetterManagement from "./pages/admin/AdminLetterManagement";
import AdminLetterTemplates from "./pages/admin/AdminLetterTemplates";
import AdminSchedule from "./pages/admin/AdminSchedule";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminUserManagement from "./pages/admin/AdminUserManagement";

// Hooks
import useDynamicFavicon from "./hooks/useDynamicFavicon";

function App() {
  useDynamicFavicon();

  return (
    <Router>
      <div className="App">
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#363636",
              color: "#fff",
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: "#10B981",
                secondary: "#fff",
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: "#EF4444",
                secondary: "#fff",
              },
            },
          }}
        />

        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Student Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute requiredRole="student">
                <StudentLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="biodata" element={<Biodata />} />
            <Route path="upload-report" element={<UploadReport />} />
            <Route
              path="registration-letter"
              element={<RegistrationLetter />}
            />
            <Route path="status" element={<Status />} />
            <Route path="exam-card" element={<ExamCard />} />
          </Route>

          {/* Admin Protected Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="applicants" element={<AdminApplicants />} />
            <Route path="detail/:id" element={<AdminApplicantDetail />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="schedule" element={<AdminSchedule />} />
            <Route path="announcement" element={<AdminAnnouncement />} />
            <Route path="config" element={<AdminConfig />} />
            <Route path="users" element={<AdminUserManagement />} />
            <Route path="letters" element={<AdminLetterManagement />} />
            <Route path="templates" element={<AdminLetterTemplates />} />
          </Route>

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
