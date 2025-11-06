import React from 'react';

// Card Component
// This is a reusable card component that creates a nice container with shadow
// It can be used to wrap content and make it look nice
const Card = ({ 
  children,      // The content to display inside the card
  className = '',  // Additional CSS classes you want to add
  onClick,       // Function to run when the card is clicked (optional)
  ...props       // Any other properties you want to pass to the card
}) => {
  return (
    <div
      // If onClick is provided, make it look clickable (cursor pointer, hover effect)
      className={`bg-white rounded-xl shadow-md p-6 ${onClick ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;

