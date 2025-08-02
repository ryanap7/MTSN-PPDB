import { Eye, File, Upload, X } from "lucide-react";
import React, { useCallback, useMemo } from "react";
import { useDropzone } from "react-dropzone";
import { UploadedFile } from "../../types";

interface FileUploadProps {
  onFileUpload: (file: UploadedFile) => void;
  onFileRemove: (category: UploadedFile["category"]) => void;
  uploadedFiles: UploadedFile[];
  maxFiles?: number;
  maxSize?: number;
  acceptedTypes?: string[];
  category: UploadedFile["category"];
}

const FileUpload: React.FC<FileUploadProps> = ({
  onFileUpload,
  onFileRemove,
  uploadedFiles,
  maxFiles = 5,
  maxSize = 5242880,
  acceptedTypes = ["pdf", "jpg", "jpeg", "png"],
  category,
}) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      acceptedFiles.forEach((file) => {
        onFileUpload({ file, category });
      });
    },
    [onFileUpload, category]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: maxFiles - uploadedFiles.length,
    maxSize,
    accept: {
      "application/pdf": [".pdf"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
    },
  });

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const isImage = (type: string) => type.startsWith("image/");

  const files = useMemo(
    () => uploadedFiles.filter((f) => f.category === category),
    [uploadedFiles, category]
  );

  return (
    <div className="space-y-4">
      {files.length < maxFiles && (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
            isDragActive
              ? "border-blue-400 bg-blue-50"
              : "border-gray-300 hover:border-gray-400"
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-lg font-medium text-gray-900 mb-2">
            {isDragActive ? "Drop files here" : "Upload files"}
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Drag and drop files here, or click to select
          </p>
          <p className="text-xs text-gray-400">
            Max {maxFiles} files, {formatFileSize(maxSize)} each
          </p>
          <p className="text-xs text-gray-400">
            Supported: {acceptedTypes.join(", ").toUpperCase()}
          </p>
        </div>
      )}

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center flex-1 min-w-0">
                <File className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {item.file.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatFileSize(item.file.size)} • {item.file.type}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-3">
                {(isImage(item.file.type) ||
                  item.file.type === "application/pdf") && (
                  <button
                    onClick={() =>
                      window.open(URL.createObjectURL(item.file), "_blank")
                    }
                    className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                    title="Preview file"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => onFileRemove(item.category)}
                  className="p-1 text-red-400 hover:text-red-600 transition-colors"
                  title="Remove file"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
