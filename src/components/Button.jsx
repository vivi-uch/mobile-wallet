import React from "react";

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
  ...props
}) => {
  const baseStyles =
    "px-6 py-3 rounded-lg font-semibold text-base transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary:
      "bg-[#6B21A8] text-white hover:bg-purple-700 focus:ring-purple-500",
    secondary: "bg-white text-gray-900 hover:bg-gray-200 focus:ring-gray-300",
    outline:
      "border-2 border-[#6B21A8] text-[#6B21A8] hover:bg-purple-50 focus:ring-purple-500",
    danger: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500",
    ghost: "text-[#6B21A8] hover:bg-purple-50 focus:ring-purple-500",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
