import {
  CheckCircle,
  ChevronDown,
  Clock,
  Eye,
  FileText,
  Search,
  Users,
  XCircle,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { useAdminStore } from "../../store/adminStore";
import { Student } from "../../types";

const AdminApplicants: React.FC = () => {
  const { applicants, fetchApplicants, updateApplicantStatus } =
    useAdminStore();
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);

  useEffect(() => {
    const loadApplicants = async () => {
      await fetchApplicants();
      setLoading(false);
    };
    loadApplicants();
  }, [fetchApplicants]);

  const filteredApplicants = applicants.filter((applicant) => {
    const matchesSearch =
      applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      applicant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (applicant.biodata?.fullName || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || applicant.registrationStatus === statusFilter;
    const matchesLevel =
      levelFilter === "all" || applicant.biodata?.desiredLevel === levelFilter;

    return matchesSearch && matchesStatus && matchesLevel;
  });

  const handleStatusUpdate = async (
    applicantId: string,
    newStatus: Student["registrationStatus"]
  ) => {
    setUpdatingStatus(applicantId);
    try {
      await updateApplicantStatus(applicantId, newStatus);
    } finally {
      setUpdatingStatus(null);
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
        return "Reviewing";
      case "submitted":
        return "Submitted";
      default:
        return "Draft";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "accepted":
        return <CheckCircle className="w-4 h-4" />;
      case "rejected":
        return <XCircle className="w-4 h-4" />;
      case "reviewing":
        return <Clock className="w-4 h-4" />;
      case "submitted":
        return <FileText className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Applicants Management
        </h1>
        <p className="text-gray-600">View and manage all PPDB applications</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search applicants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none"
            >
              <option value="all">All Status</option>
              <option value="submitted">Submitted</option>
              <option value="reviewing">Under Review</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
          </div>

          {/* Level Filter */}
          <div className="relative">
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none"
            >
              <option value="all">All Levels</option>
              <option value="MI">MI</option>
              <option value="MTs">MTs</option>
              <option value="MA">MA</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Users className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">
                {filteredApplicants.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <FileText className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-600">Submitted</p>
              <p className="text-2xl font-bold text-blue-600">
                {
                  filteredApplicants.filter(
                    (a) => a.registrationStatus === "submitted"
                  ).length
                }
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Clock className="w-8 h-8 text-yellow-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-600">Reviewing</p>
              <p className="text-2xl font-bold text-yellow-600">
                {
                  filteredApplicants.filter(
                    (a) => a.registrationStatus === "reviewing"
                  ).length
                }
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <CheckCircle className="w-8 h-8 text-emerald-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-600">Accepted</p>
              <p className="text-2xl font-bold text-emerald-600">
                {
                  filteredApplicants.filter(
                    (a) => a.registrationStatus === "accepted"
                  ).length
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Applicants Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Applicant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Level & Major
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Applied Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredApplicants.map((applicant) => (
                <tr key={applicant.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                        <Users className="w-6 h-6 text-gray-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {applicant.biodata?.fullName || applicant.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {applicant.email}
                        </div>
                        {applicant.biodata?.phone && (
                          <div className="text-sm text-gray-500">
                            {applicant.biodata.phone}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {applicant.biodata?.desiredLevel || "Not specified"}
                    </div>
                    {applicant.biodata?.desiredMajor && (
                      <div className="text-sm text-gray-500">
                        {applicant.biodata.desiredMajor}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(applicant.createdAt).toLocaleDateString("id-ID")}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                          applicant.registrationStatus
                        )}`}
                      >
                        {getStatusIcon(applicant.registrationStatus)}
                        <span className="ml-1">
                          {getStatusText(applicant.registrationStatus)}
                        </span>
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-3">
                      <Link
                        to={`/admin/detail/${applicant.id}`}
                        className="text-blue-600 hover:text-blue-900 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>

                      {applicant.registrationStatus === "submitted" && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() =>
                              handleStatusUpdate(applicant.id, "reviewing")
                            }
                            disabled={updatingStatus === applicant.id}
                            className="text-yellow-600 hover:text-yellow-900 transition-colors disabled:opacity-50"
                            title="Mark as reviewing"
                          >
                            {updatingStatus === applicant.id ? (
                              <LoadingSpinner size="sm" />
                            ) : (
                              <Clock className="w-4 h-4" />
                            )}
                          </button>
                          <button
                            onClick={() =>
                              handleStatusUpdate(applicant.id, "accepted")
                            }
                            disabled={updatingStatus === applicant.id}
                            className="text-emerald-600 hover:text-emerald-900 transition-colors disabled:opacity-50"
                            title="Accept application"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              handleStatusUpdate(applicant.id, "rejected")
                            }
                            disabled={updatingStatus === applicant.id}
                            className="text-red-600 hover:text-red-900 transition-colors disabled:opacity-50"
                            title="Reject application"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      {applicant.registrationStatus === "reviewing" && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() =>
                              handleStatusUpdate(applicant.id, "accepted")
                            }
                            disabled={updatingStatus === applicant.id}
                            className="text-emerald-600 hover:text-emerald-900 transition-colors disabled:opacity-50"
                            title="Accept application"
                          >
                            {updatingStatus === applicant.id ? (
                              <LoadingSpinner size="sm" />
                            ) : (
                              <CheckCircle className="w-4 h-4" />
                            )}
                          </button>
                          <button
                            onClick={() =>
                              handleStatusUpdate(applicant.id, "rejected")
                            }
                            disabled={updatingStatus === applicant.id}
                            className="text-red-600 hover:text-red-900 transition-colors disabled:opacity-50"
                            title="Reject application"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredApplicants.length === 0 && (
          <div className="p-6 text-center text-gray-500">
            <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No applicants found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminApplicants;
