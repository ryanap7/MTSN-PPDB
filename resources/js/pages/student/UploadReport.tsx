import { CheckCircle, FileText, Upload as UploadIcon } from "lucide-react";
import React from "react";
import FileUpload from "../../components/common/FileUpload";
import { useStudentStore } from "../../store/studentStore";
import { UploadedFile } from "../../types";

const UploadReport: React.FC = () => {
  const { uploadedFiles, addUploadedFile, removeUploadedFile } =
    useStudentStore();

  const handleFileUpload = (file: UploadedFile) => {
    addUploadedFile(file);
  };

  const handleFileRemove = (fileId: string) => {
    removeUploadedFile(fileId);
  };

  const reportFiles = uploadedFiles.filter(
    (file) => file.category === "report"
  );
  const certificateFiles = uploadedFiles.filter(
    (file) => file.category === "certificate"
  );
  const photoFiles = uploadedFiles.filter((file) => file.category === "photo");
  const otherFiles = uploadedFiles.filter((file) => file.category === "other");

  const uploadSections = [
    {
      title: "Report Cards",
      description: "Upload your latest report cards (PDF format preferred)",
      category: "report" as const,
      files: reportFiles,
      icon: FileText,
      maxFiles: 3,
      required: true,
    },
    {
      title: "Achievement Certificates",
      description: "Upload any certificates or achievement documents",
      category: "certificate" as const,
      files: certificateFiles,
      icon: CheckCircle,
      maxFiles: 5,
      required: false,
    },
    {
      title: "Student Photo",
      description: "Upload a recent passport-style photo",
      category: "photo" as const,
      files: photoFiles,
      icon: UploadIcon,
      maxFiles: 1,
      required: true,
    },
    {
      title: "Other Documents",
      description: "Upload any other supporting documents",
      category: "other" as const,
      files: otherFiles,
      icon: FileText,
      maxFiles: 3,
      required: false,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Upload Documents</h1>
        <p className="text-gray-600">
          Upload all required documents for your application. Make sure all
          files are clear and readable.
        </p>
      </div>

      {/* Upload Requirements */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-sm font-medium text-blue-900 mb-2">
          Upload Requirements:
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Maximum file size: 5MB per file</li>
          <li>• Supported formats: PDF, JPG, JPEG, PNG</li>
          <li>• Make sure all documents are clear and readable</li>
          <li>• Report cards must be from the last 2 semesters</li>
        </ul>
      </div>

      {/* Upload Sections */}
      <div className="space-y-8">
        {uploadSections.map((section) => {
          const Icon = section.icon;
          return (
            <div
              key={section.category}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center mb-4">
                <div
                  className={`p-2 rounded-full ${
                    section.required ? "bg-red-100" : "bg-gray-100"
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${
                      section.required ? "text-red-600" : "text-gray-600"
                    }`}
                  />
                </div>
                <div className="ml-4">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {section.title}
                    {section.required && (
                      <span className="text-red-500 ml-1">*</span>
                    )}
                  </h2>
                  <p className="text-sm text-gray-600">{section.description}</p>
                </div>
              </div>

              <FileUpload
                onFileUpload={handleFileUpload}
                onFileRemove={handleFileRemove}
                uploadedFiles={section.files}
                maxFiles={section.maxFiles}
                category={section.category}
              />

              {section.files.length > 0 && (
                <div className="mt-4 text-sm text-emerald-600">
                  ✓ {section.files.length} file(s) uploaded
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Upload Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {uploadSections.map((section) => (
            <div key={section.category} className="text-center">
              <div
                className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center ${
                  section.files.length > 0 ? "bg-emerald-100" : "bg-gray-100"
                }`}
              >
                <section.icon
                  className={`w-6 h-6 ${
                    section.files.length > 0
                      ? "text-emerald-600"
                      : "text-gray-400"
                  }`}
                />
              </div>
              <p className="text-sm font-medium text-gray-900 mt-2">
                {section.title}
              </p>
              <p
                className={`text-xs ${
                  section.files.length > 0
                    ? "text-emerald-600"
                    : "text-gray-500"
                }`}
              >
                {section.files.length}/{section.maxFiles} files
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Total files uploaded:{" "}
            <span className="font-medium">{uploadedFiles.length}</span>
          </p>
          {uploadedFiles.length === 0 && (
            <p className="text-sm text-amber-600 mt-2">
              Please upload at least the required documents to proceed with your
              application.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadReport;
