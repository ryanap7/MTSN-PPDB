import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  className?: string;
}

const Input: React.FC<InputProps> = ({ label, className = "", ...props }) => (
  <div>
    {label && (
      <label className="block text-sm font-medium text-gray-700">{label}</label>
    )}
    <input
      {...props}
      className={`${
        label ? "mt-1" : "mt-0"
      } w-full px-3 py-2 border border-gray-300 rounded text-sm shadow-sm focus:ring-purple-500 focus:border-purple-500 ${className}`}
    />
  </div>
);

export default Input;
