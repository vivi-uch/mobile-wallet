import React from "react";

const Button = ({
  children, // The text or content inside the button (e.g., "Login", "Submit")
  onClick, // Function to run when button is clicked
  type = "button", // Button type (button, submit, reset) - default is 'button'
  variant = "primary", // Button style variant - default is 'primary'
  className = "", // Additional CSS classes you want to add
  disabled = false, // Whether the button is disabled (can't be clicked)
  ...props // Any other properties you want to pass to the button
}) => {
  // Base styles that all buttons have (padding, rounded corners, etc.)
  const baseStyles =
    "px-6 py-3 rounded-lg font-semibold text-base transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2";

  // Different button styles (colors) based on the variant prop
  const variants = {
    primary:
      "bg-[#6B21A8] text-white hover:bg-purple-700 focus:ring-purple-500", // Purple button
    secondary:
      "bg-[#FFC107] text-gray-900 hover:bg-yellow-400 focus:ring-yellow-500", // Yellow button
    outline:
      "border-2 border-[#6B21A8] text-[#6B21A8] hover:bg-purple-50 focus:ring-purple-500", // Outlined button
    danger: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500", // Red button
    ghost: "text-[#6B21A8] hover:bg-purple-50 focus:ring-purple-500", // Transparent button
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      // Combine base styles, variant styles, and any additional className
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
