import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle,
  FileText,
  Upload,
  User,
} from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useStudentStore } from "../../store/studentStore";

const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const { biodata, registrationStatus, uploadedFiles } = useStudentStore();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "rejected":
        return "bg-red-50 text-red-700 border-red-200";
      case "reviewing":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case "submitted":
        return "bg-blue-50 text-blue-700 border-blue-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "accepted":
        return "Application Accepted";
      case "rejected":
        return "Application Rejected";
      case "reviewing":
        return "Under Review";
      case "submitted":
        return "Application Submitted";
      default:
        return "Draft";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "accepted":
        return <CheckCircle className="w-5 h-5" />;
      case "rejected":
        return <AlertCircle className="w-5 h-5" />;
      case "reviewing":
        return <Calendar className="w-5 h-5" />;
      case "submitted":
        return <FileText className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const completionSteps = [
    {
      title: "Complete Biodata",
      description: "Fill in your personal information",
      completed: !!biodata,
      link: "/biodata",
      icon: User,
    },
    {
      title: "Upload Documents",
      description: "Upload required documents and report cards",
      completed: uploadedFiles.length > 0,
      link: "/upload-report",
      icon: Upload,
    },
    {
      title: "Review & Submit",
      description: "Review your application and submit",
      completed: registrationStatus !== "draft",
      link: "/status",
      icon: CheckCircle,
    },
  ];

  const completedSteps = completionSteps.filter(
    (step) => step.completed
  ).length;
  const progressPercentage = (completedSteps / completionSteps.length) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">
          Manage your PPDB application from this dashboard
        </p>
      </div>

      {/* Status Card */}
      <div
        className={`p-6 rounded-lg border-2 ${getStatusColor(
          registrationStatus
        )}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {getStatusIcon(registrationStatus)}
            <div className="ml-3">
              <h3 className="text-lg font-semibold">
                {getStatusText(registrationStatus)}
              </h3>
              <p className="text-sm opacity-80">
                {registrationStatus === "draft"
                  ? "Complete your application to submit"
                  : "Your application is being processed"}
              </p>
            </div>
          </div>
          <Link
            to="/status"
            className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md bg-white bg-opacity-20 hover:bg-opacity-30 transition-colors"
          >
            View Details
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>

      {/* Progress Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Application Progress
          </h3>
          <span className="text-sm font-medium text-gray-600">
            {completedSteps}/{completionSteps.length} completed
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <div className="space-y-4">
          {completionSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  step.completed
                    ? "bg-emerald-50 border-emerald-200"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex items-center">
                  <div
                    className={`p-2 rounded-full ${
                      step.completed
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-medium text-gray-900">{step.title}</h4>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                </div>
                <Link
                  to={step.link}
                  className={`inline-flex items-center px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                    step.completed
                      ? "text-emerald-700 hover:bg-emerald-100"
                      : "text-blue-700 hover:bg-blue-50"
                  }`}
                >
                  {step.completed ? "Edit" : "Complete"}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </h3>
          <div className="space-y-3">
            <Link
              to="/biodata"
              className="flex items-center p-3 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              <User className="w-5 h-5 mr-3 text-blue-600" />
              Update Biodata
            </Link>
            <Link
              to="/upload-report"
              className="flex items-center p-3 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              <Upload className="w-5 h-5 mr-3 text-emerald-600" />
              Upload Documents
            </Link>
            <Link
              to="/registration-letter"
              className="flex items-center p-3 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              <FileText className="w-5 h-5 mr-3 text-purple-600" />
              Download Registration Letter
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Application Summary
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Biodata Completion:</span>
              <span
                className={`font-medium ${
                  biodata ? "text-emerald-600" : "text-gray-400"
                }`}
              >
                {biodata ? "Complete" : "Incomplete"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Documents Uploaded:</span>
              <span className="font-medium text-gray-900">
                {uploadedFiles.length} file(s)
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Registration Status:</span>
              <span
                className={`font-medium ${
                  registrationStatus === "accepted"
                    ? "text-emerald-600"
                    : registrationStatus === "rejected"
                    ? "text-red-600"
                    : registrationStatus === "reviewing"
                    ? "text-yellow-600"
                    : registrationStatus === "submitted"
                    ? "text-blue-600"
                    : "text-gray-400"
                }`}
              >
                {getStatusText(registrationStatus)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Desired Level:</span>
              <span className="font-medium text-gray-900">
                {biodata?.desiredLevel || "Not specified"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
