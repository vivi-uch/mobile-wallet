import React, { useState } from "react";
// useNavigate is a hook from react-router-dom that lets us navigate to different pages
// Think of it like a GPS - it tells React Router where to go
// Example: navigate('/dashboard') will take the user to the dashboard page
import { useNavigate, Link } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";
import Card from "../components/Card";
// Import the API functions we created
import { getUserByEmail } from "../utils/api";

const Login = () => {
  // useNavigate() returns a function we can call to go to different pages
  // We store it in a variable called 'navigate'
  const navigate = useNavigate();

  // useState is a React hook that lets us store data that can change
  // formData stores the email and password the user types
  // setFormData is a function to update formData
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // errors stores any validation errors (like "email is required")
  const [errors, setErrors] = useState({});

  // isLoading tells us if we're waiting for the server to respond
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    // Prevent the form from submitting normally (which would refresh the page)
    e.preventDefault();

    // Check if the form has any errors
    if (!validateForm()) {
      return;
    }

    // Show loading spinner
    setIsLoading(true);

    try {
      // Get user from JSON server by email
      const user = await getUserByEmail(formData.email);

      // Check if user exists and password matches
      if (user && user.password === formData.password) {
        // Store user ID in sessionStorage (temporary storage, cleared when browser closes)
        // We only store the ID, not the full user data
        sessionStorage.setItem("userId", user.id.toString());

        // Navigate to dashboard page
        navigate("/dashboard");
      } else {
        // Show error if email or password is wrong
        setErrors({
          email: "Invalid email or password",
          password: "Invalid email or password",
        });
      }
    } catch (error) {
      // Show error if something went wrong
      alert(
        "Error logging in. Please make sure the JSON server is running (npm run server)"
      );
      console.error("Login error:", error);
    } finally {
      // Hide loading spinner
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-4">
            <div className="bg-[#6B21A8] text-white p-3 rounded-lg font-bold text-2xl w-16 h-16 mx-auto flex items-center justify-center">
              MW
            </div>
          </Link>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600">Login to your M-Wallet account</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              name="email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
            />

            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-[#6B21A8] focus:ring-[#6B21A8]"
                />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <Link to="#" className="text-sm text-[#6B21A8] hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-[#6B21A8] font-semibold hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;
