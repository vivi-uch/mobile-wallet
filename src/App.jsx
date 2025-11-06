import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Splash from "./pages/Splash";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Transfer from "./pages/Transfer";
import Airtime from "./pages/Airtime";
import Bills from "./pages/Bills";
import TransactionHistory from "./pages/TransactionHistory";
import Profile from "./pages/Profile";
// Import API function to get user data
import { getUserById } from "./utils/api";

// Protected Route Component
// This component checks if a user is logged in before showing protected pages
// If no user is logged in, it redirects to the login page
const ProtectedRoute = ({ children }) => {
  // Check if user ID exists in sessionStorage
  // sessionStorage is temporary storage that clears when browser closes
  const userId = sessionStorage.getItem("userId");

  // If userId exists, show the protected page, otherwise go to login
  return userId ? children : <Navigate to="/login" />;
};

function App() {
  // useState stores the current logged-in user's data
  const [user, setUser] = useState(null);

  // useEffect runs when the component first loads
  // It's like telling React: "When this page loads, do this"
  useEffect(() => {
    // Get the user ID from sessionStorage
    const userId = sessionStorage.getItem("userId");

    // If we have a user ID, fetch the full user data from JSON server
    if (userId) {
      getUserById(parseInt(userId)).then((userData) => {
        if (userData) {
          setUser(userData);
        }
      });
    }
  }, []); // The empty array [] means this only runs once when the page loads

  return (
    // Router wraps all our pages and handles navigation between them
    <Router>
      <div className="App">
        {/* Navbar shows on all pages, we pass the user data to it */}
        <Navbar user={user} setUser={setUser} />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Splash />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/transfer"
            element={
              <ProtectedRoute>
                <Transfer />
              </ProtectedRoute>
            }
          />
          <Route
            path="/airtime"
            element={
              <ProtectedRoute>
                <Airtime />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bills"
            element={
              <ProtectedRoute>
                <Bills />
              </ProtectedRoute>
            }
          />
          <Route
            path="/transactions"
            element={
              <ProtectedRoute>
                <TransactionHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
