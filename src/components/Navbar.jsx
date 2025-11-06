import React, { useState } from "react";
// Link is used to create clickable links to different pages (like <a> tag but for React Router)
// useNavigate is a hook that lets us navigate programmatically (like clicking a link with code)
// useLocation is a hook that tells us which page we're currently on
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  // useNavigate() gives us a function to navigate to different pages
  // Example: navigate('/dashboard') will take user to dashboard
  const navigate = useNavigate();

  // useLocation() tells us the current page URL
  // location.pathname is like "/dashboard" or "/login"
  const location = useLocation();

  // useState stores whether the mobile menu is open or closed
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Check if we're on login or signup page (we don't show navbar on those pages)
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/signup";

  // Don't show navbar on login/signup pages
  if (isAuthPage) return null;

  // Function to handle logout
  const handleLogout = () => {
    // Clear user ID from sessionStorage
    sessionStorage.removeItem("userId");

    // Clear user data in App component
    if (setUser) {
      setUser(null);
    }

    // Navigate to login page
    navigate("/login");
  };

  const navLinks = user
    ? [
        { path: "/dashboard", label: "Dashboard" },
        { path: "/transfer", label: "Transfer" },
        { path: "/airtime", label: "Airtime" },
        { path: "/bills", label: "Bills" },
        { path: "/transactions", label: "History" },
        { path: "/profile", label: "Profile" },
      ]
    : [
        { path: "/login", label: "Login" },
        { path: "/signup", label: "Sign Up" },
      ];

  return (
    <nav className="bg-white shadow-md top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to={user ? "/dashboard" : "/"}
            className="flex items-center space-x-2"
          >
            <div className="bg-[#6B21A8] text-white p-2 rounded-lg font-bold text-xl">
              MW
            </div>
            <span className="text-xl font-bold text-gray-800">M-Wallet</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "text-[#6B21A8] bg-purple-50"
                    : "text-gray-700 hover:text-[#6B21A8] hover:bg-purple-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-md text-sm font-medium hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  location.pathname === link.path
                    ? "text-[#6B21A8] bg-purple-50"
                    : "text-gray-700 hover:text-[#6B21A8] hover:bg-purple-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 mt-2 bg-red-500 text-white rounded-md text-base font-medium hover:bg-red-600"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
