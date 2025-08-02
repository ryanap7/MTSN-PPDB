import React from "react";

const FileInput = ({
  label,
  name,
  onChange,
}: {
  label: string;
  name: string;
  onChange: (name: string, file: File | null) => void;
}) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <input
      type="file"
      accept="image/*,application/pdf"
      onChange={(e) => onChange(name, e.target.files?.[0] || null)}
      className="mt-1 block w-full text-sm text-gray-600 file:px-4 file:py-1.5 file:rounded-md file:border-0 file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
    />
  </div>
);

export default FileInput;
