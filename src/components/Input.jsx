import React from "react";

// Input Component
// This is a reusable input field component that can be used in forms
// It accepts different props (properties) to customize how it looks and behaves
const Input = ({
  label, // The label text shown above the input (e.g., "Email Address")
  type = "text", // Input type (text, email, password, number, etc.) - default is 'text'
  placeholder, // Placeholder text shown inside the input when it's empty
  value, // The current value in the input field
  onChange, // Function to run when the user types in the input
  error, // Error message to display below the input (if any)
  className = "", // Additional CSS classes you want to add
  ...props // Any other properties you want to pass to the input
}) => {
  return (
    <div className="mb-4">
      {/* Show label only if one is provided */}
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        // If there's an error, show red border, otherwise show gray border
        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B21A8] focus:border-transparent transition-all ${
          error ? "border-red-500" : "border-gray-300"
        } ${className}`}
        {...props}
      />
      {/* Show error message only if there's an error */}
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Input;
