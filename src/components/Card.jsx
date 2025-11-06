import React from "react";


const Card = ({ children, className = "", onClick, ...props }) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-md p-6 ${
        onClick ? "cursor-pointer hover:shadow-lg transition-shadow" : ""
      } ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
