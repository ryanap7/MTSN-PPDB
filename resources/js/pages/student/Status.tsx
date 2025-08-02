import React from "react";
import { Link } from "react-router-dom";
import { useStudentStore } from "../../store/studentStore";
import { useAuthStore } from "../../store/authStore";
import {
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  FileText,
  Upload,
  Send,
  ArrowRight,
} from "lucide-react";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const Status: React.FC = () => {
  const { user } = useAuthStore();
  const {
    biodata,
    registrationStatus,
    uploadedFiles,
    updateRegistrationStatus,
  } = useStudentStore();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "accepted":
        return {
          title: "Application Accepted",
          description:
            "Congratulations! Your application has been accepted. Please proceed to download your exam card.",
          icon: CheckCircle,
          color: "text-emerald-600",
          bgColor: "bg-emerald-50",
          borderColor: "border-emerald-200",
        };
      case "rejected":
        return {
          title: "Application Rejected",
          description:
            "Unfortunately, your application was not accepted. You may try again next year.",
          icon: XCircle,
          color: "text-red-600",
          bgColor: "bg-red-50",
          borderColor: "border-red-200",
        };
      case "reviewing":
        return {
          title: "Under Review",
          description:
            "Your application is currently being reviewed by our admissions team. Please wait for further updates.",
          icon: Clock,
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          borderColor: "border-yellow-200",
        };
      case "submitted":
        return {
          title: "Application Submitted",
          description:
            "Your application has been submitted successfully and is waiting for review.",
          icon: FileText,
          color: "text-blue-600",
          bgColor: "bg-blue-50",
          borderColor: "border-blue-200",
        };
      default:
        return {
          title: "Draft",
          description:
            "Your application is still in draft. Complete all required information and submit your application.",
          icon: AlertCircle,
          color: "text-gray-600",
          bgColor: "bg-gray-50",
          borderColor: "border-gray-200",
        };
    }
  };

  const statusInfo = getStatusInfo(registrationStatus);
  const StatusIcon = statusInfo.icon;

  const isApplicationComplete = biodata && uploadedFiles.length > 0;
  const canSubmit = isApplicationComplete && registrationStatus === "draft";

  const handleSubmit = async () => {
    if (!canSubmit) return;

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      updateRegistrationStatus("submitted");
    } catch (error) {
      console.error("Failed to submit application:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const applicationSteps = [
    {
      name: "Complete Biodata",
      completed: !!biodata,
      link: "/biodata",
    },
    {
      name: "Upload Documents",
      completed: uploadedFiles.length > 0,
      link: "/upload-report",
    },
    {
      name: "Submit Application",
      completed: registrationStatus !== "draft",
      link: "/status",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Application Status</h1>
        <p className="text-gray-600">
          Track the progress of your PPDB application
        </p>
      </div>

      {/* Current Status */}
      <div
        className={`p-6 rounded-lg border-2 ${statusInfo.bgColor} ${statusInfo.borderColor}`}
      >
        <div className="flex items-start">
          <div className={`p-3 rounded-full ${statusInfo.bgColor}`}>
            <StatusIcon className={`w-8 h-8 ${statusInfo.color}`} />
          </div>
          <div className="ml-4 flex-1">
            <h2 className={`text-xl font-semibold ${statusInfo.color}`}>
              {statusInfo.title}
            </h2>
            <p className={`mt-2 ${statusInfo.color} opacity-80`}>
              {statusInfo.description}
            </p>

            {registrationStatus === "accepted" && (
              <Link
                to="/exam-card"
                className="inline-flex items-center mt-4 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-md text-sm font-medium transition-colors"
              >
                Download Exam Card
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Application Progress */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Application Progress
        </h3>

        <div className="space-y-4">
          {applicationSteps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  step.completed
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {step.completed ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-medium">{index + 1}</span>
                )}
              </div>

              <div className="ml-4 flex-1">
                <p
                  className={`font-medium ${
                    step.completed ? "text-gray-900" : "text-gray-500"
                  }`}
                >
                  {step.name}
                </p>
              </div>

              <Link
                to={step.link}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
              >
                {step.completed ? "Edit" : "Complete"}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Application Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Application Summary
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">
              Personal Information
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Name:</span>
                <span className="font-medium">
                  {biodata?.fullName || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="font-medium">{user?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Phone:</span>
                <span className="font-medium">
                  {biodata?.phone || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Desired Level:</span>
                <span className="font-medium">
                  {biodata?.desiredLevel || "Not selected"}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-3">Documents</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Files:</span>
                <span className="font-medium">{uploadedFiles.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Report Cards:</span>
                <span className="font-medium">
                  {uploadedFiles.filter((f) => f.category === "report").length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Certificates:</span>
                <span className="font-medium">
                  {
                    uploadedFiles.filter((f) => f.category === "certificate")
                      .length
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Photos:</span>
                <span className="font-medium">
                  {uploadedFiles.filter((f) => f.category === "photo").length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      {registrationStatus === "draft" && (
        <div className="space-y-4">
          {!isApplicationComplete && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-amber-600 mr-3" />
                <div>
                  <h4 className="text-sm font-medium text-amber-900">
                    Application Incomplete
                  </h4>
                  <p className="text-sm text-amber-700">
                    Please complete your biodata and upload required documents
                    before submitting.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={!canSubmit || isSubmitting}
              className={`
                inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm 
                text-base font-medium text-white transition-colors
                ${
                  canSubmit
                    ? "bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    : "bg-gray-400 cursor-not-allowed"
                }
              `}
            >
              {isSubmitting ? (
                <LoadingSpinner size="sm" className="text-white mr-2" />
              ) : (
                <Send className="w-5 h-5 mr-2" />
              )}
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        </div>
      )}

      {/* Next Steps */}
      {registrationStatus === "submitted" && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-blue-900 mb-2">
            Next Steps:
          </h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>
              • Your application will be reviewed within 3-5 business days
            </li>
            <li>• You will receive an email notification about the decision</li>
            <li>
              • If accepted, you can download your exam card from this page
            </li>
          </ul>
        </div>
      )}

      {registrationStatus === "accepted" && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-emerald-900 mb-2">
            Congratulations! Next Steps:
          </h4>
          <ul className="text-sm text-emerald-800 space-y-1">
            <li>• Download your exam card</li>
            <li>• Print and bring it on the exam day</li>
            <li>• Check your email for exam schedule and venue details</li>
            <li>• Prepare for the entrance examination</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Status;
