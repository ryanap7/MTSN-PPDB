import {
  ArrowLeft,
  CheckCircle,
  Clock,
  Download,
  Eye,
  FileText,
  Mail,
  MapPin,
  Phone,
  School,
  User,
  XCircle,
} from "lucide-react";
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { useAdminStore } from "../../store/adminStore";

const AdminApplicantDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    applicants,
    selectedApplicant,
    selectApplicant,
    updateApplicantStatus,
  } = useAdminStore();
  const [updatingStatus, setUpdatingStatus] = React.useState(false);

  useEffect(() => {
    if (id) {
      const applicant = applicants.find((a) => a.id === id);
      if (applicant) {
        selectApplicant(applicant);
      }
    }
  }, [id, applicants, selectApplicant]);

  const handleStatusUpdate = async (
    newStatus: typeof selectedApplicant.registrationStatus
  ) => {
    if (!selectedApplicant) return;

    setUpdatingStatus(true);
    try {
      await updateApplicantStatus(selectedApplicant.id, newStatus);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "text-emerald-600 bg-emerald-50 border-emerald-200";
      case "rejected":
        return "text-red-600 bg-red-50 border-red-200";
      case "reviewing":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "submitted":
        return "text-blue-600 bg-blue-50 border-blue-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "accepted":
        return "Accepted";
      case "rejected":
        return "Rejected";
      case "reviewing":
        return "Under Review";
      case "submitted":
        return "Submitted";
      default:
        return "Draft";
    }
  };

  if (!selectedApplicant) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const { biodata } = selectedApplicant;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={() => navigate("/admin/applicants")}
            className="mr-4 p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {biodata?.fullName || selectedApplicant.name}
            </h1>
            <p className="text-gray-600">Application Details</p>
          </div>
        </div>

        {/* Status Badge */}
        <div
          className={`px-4 py-2 rounded-full border ${getStatusColor(
            selectedApplicant.registrationStatus
          )}`}
        >
          <span className="font-medium">
            {getStatusText(selectedApplicant.registrationStatus)}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      {(selectedApplicant.registrationStatus === "submitted" ||
        selectedApplicant.registrationStatus === "reviewing") && (
        <div className="flex space-x-4">
          {selectedApplicant.registrationStatus === "submitted" && (
            <button
              onClick={() => handleStatusUpdate("reviewing")}
              disabled={updatingStatus}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:opacity-50 transition-colors"
            >
              {updatingStatus ? (
                <LoadingSpinner size="sm" className="text-white mr-2" />
              ) : (
                <Clock className="w-4 h-4 mr-2" />
              )}
              Mark as Reviewing
            </button>
          )}

          <button
            onClick={() => handleStatusUpdate("accepted")}
            disabled={updatingStatus}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 transition-colors"
          >
            {updatingStatus ? (
              <LoadingSpinner size="sm" className="text-white mr-2" />
            ) : (
              <CheckCircle className="w-4 h-4 mr-2" />
            )}
            Accept Application
          </button>

          <button
            onClick={() => handleStatusUpdate("rejected")}
            disabled={updatingStatus}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 transition-colors"
          >
            {updatingStatus ? (
              <LoadingSpinner size="sm" className="text-white mr-2" />
            ) : (
              <XCircle className="w-4 h-4 mr-2" />
            )}
            Reject Application
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          {biodata && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-6">
                <User className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-lg font-semibold text-gray-900">
                  Personal Information
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Full Name
                  </label>
                  <p className="text-sm text-gray-900">{biodata.fullName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Nickname
                  </label>
                  <p className="text-sm text-gray-900">
                    {biodata.nickname || "-"}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Gender
                  </label>
                  <p className="text-sm text-gray-900">
                    {biodata.gender === "male" ? "Male" : "Female"}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Place of Birth
                  </label>
                  <p className="text-sm text-gray-900">{biodata.birthPlace}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Date of Birth
                  </label>
                  <p className="text-sm text-gray-900">
                    {new Date(biodata.birthDate).toLocaleDateString("id-ID")}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Religion
                  </label>
                  <p className="text-sm text-gray-900">{biodata.religion}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Nationality
                  </label>
                  <p className="text-sm text-gray-900">{biodata.nationality}</p>
                </div>
              </div>
            </div>
          )}

          {/* Contact Information */}
          {biodata && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-6">
                <Phone className="w-6 h-6 text-emerald-600 mr-3" />
                <h2 className="text-lg font-semibold text-gray-900">
                  Contact Information
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Phone Number
                  </label>
                  <p className="text-sm text-gray-900">{biodata.phone}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Email Address
                  </label>
                  <p className="text-sm text-gray-900">{biodata.email}</p>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Address
                  </label>
                  <p className="text-sm text-gray-900">{biodata.address}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Postal Code
                  </label>
                  <p className="text-sm text-gray-900">
                    {biodata.postalCode || "-"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Parent Information */}
          {biodata && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-6">
                <User className="w-6 h-6 text-purple-600 mr-3" />
                <h2 className="text-lg font-semibold text-gray-900">
                  Parent Information
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-medium text-gray-900 mb-4 border-b pb-2">
                    Father's Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Name
                      </label>
                      <p className="text-sm text-gray-900">
                        {biodata.fatherName}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Occupation
                      </label>
                      <p className="text-sm text-gray-900">
                        {biodata.fatherJob || "-"}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Phone
                      </label>
                      <p className="text-sm text-gray-900">
                        {biodata.fatherPhone || "-"}
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-4 border-b pb-2">
                    Mother's Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Name
                      </label>
                      <p className="text-sm text-gray-900">
                        {biodata.motherName}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Occupation
                      </label>
                      <p className="text-sm text-gray-900">
                        {biodata.motherJob || "-"}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Phone
                      </label>
                      <p className="text-sm text-gray-900">
                        {biodata.motherPhone || "-"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* School Information */}
          {biodata && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-6">
                <School className="w-6 h-6 text-orange-600 mr-3" />
                <h2 className="text-lg font-semibold text-gray-900">
                  School Information
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Previous School
                  </label>
                  <p className="text-sm text-gray-900">
                    {biodata.previousSchool}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Desired Level
                  </label>
                  <p className="text-sm text-gray-900">
                    {biodata.desiredLevel}
                  </p>
                </div>
                {biodata.desiredMajor && (
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Desired Major
                    </label>
                    <p className="text-sm text-gray-900">
                      {biodata.desiredMajor}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Application Summary */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Application Summary
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Application ID</span>
                <span className="text-sm font-medium text-gray-900">
                  {selectedApplicant.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Applied Date</span>
                <span className="text-sm font-medium text-gray-900">
                  {new Date(selectedApplicant.createdAt).toLocaleDateString(
                    "id-ID"
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Status</span>
                <span
                  className={`text-sm font-medium ${
                    selectedApplicant.registrationStatus === "accepted"
                      ? "text-emerald-600"
                      : selectedApplicant.registrationStatus === "rejected"
                      ? "text-red-600"
                      : selectedApplicant.registrationStatus === "reviewing"
                      ? "text-yellow-600"
                      : selectedApplicant.registrationStatus === "submitted"
                      ? "text-blue-600"
                      : "text-gray-600"
                  }`}
                >
                  {getStatusText(selectedApplicant.registrationStatus)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Biodata Complete</span>
                <span
                  className={`text-sm font-medium ${
                    biodata ? "text-emerald-600" : "text-red-600"
                  }`}
                >
                  {biodata ? "Yes" : "No"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Documents</span>
                <span className="text-sm font-medium text-gray-900">
                  {selectedApplicant.uploadedFiles?.length || 0} files
                </span>
              </div>
            </div>
          </div>

          {/* Uploaded Documents */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <FileText className="w-5 h-5 text-gray-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">
                Uploaded Documents
              </h3>
            </div>

            {selectedApplicant.uploadedFiles &&
            selectedApplicant.uploadedFiles.length > 0 ? (
              <div className="space-y-3">
                {selectedApplicant.uploadedFiles.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center flex-1 min-w-0">
                      <FileText className="w-4 h-4 text-gray-400 mr-3 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024 / 1024).toFixed(2)} MB •{" "}
                          {file.category}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 ml-3">
                      <button
                        onClick={() => window.open(file.url, "_blank")}
                        className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
                        title="View file"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          const link = document.createElement("a");
                          link.href = file.url;
                          link.download = file.name;
                          link.click();
                        }}
                        className="p-1 text-gray-600 hover:text-gray-800 transition-colors"
                        title="Download file"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No documents uploaded</p>
            )}
          </div>

          {/* Contact Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Contact Actions
            </h3>
            <div className="space-y-3">
              {biodata?.email && (
                <a
                  href={`mailto:${biodata.email}`}
                  className="flex items-center p-3 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <Mail className="w-5 h-5 mr-3 text-blue-600" />
                  Send Email
                </a>
              )}
              {biodata?.phone && (
                <a
                  href={`tel:${biodata.phone}`}
                  className="flex items-center p-3 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <Phone className="w-5 h-5 mr-3 text-emerald-600" />
                  Call Phone
                </a>
              )}
              {biodata?.address && (
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    biodata.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-3 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <MapPin className="w-5 h-5 mr-3 text-purple-600" />
                  View Address
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminApplicantDetail;
