import React, { useState, useEffect } from "react";
// useNavigate is a hook that lets us navigate to different pages
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";
import Card from "../components/Card";
// Import API functions to get and update user data
import { getUserById, updateUser } from "../utils/api";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // useEffect runs when the component loads
  // It fetches the user's profile data from JSON server
  useEffect(() => {
    // Get the current user's ID from sessionStorage
    const userId = sessionStorage.getItem("userId");

    if (userId) {
      // Fetch user data from JSON server
      getUserById(parseInt(userId)).then((userData) => {
        if (userData) {
          setUser(userData);
          // Fill the form with current user data
          setFormData({
            fullName: userData.fullName || "",
            email: userData.email || "",
            phone: userData.phone || "",
            address: userData.address || "",
          });
        }
        setIsLoading(false);
      });
    } else {
      setIsLoading(false);
    }
  }, []);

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

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    // Prevent form from submitting normally
    e.preventDefault();

    // Check if form is valid
    if (!validateForm()) {
      return;
    }

    try {
      // Get the current user's ID
      const userId = sessionStorage.getItem("userId");
      if (!userId) {
        alert("Please login to continue");
        navigate("/login");
        return;
      }

      // Update user profile in JSON server
      await updateUser(parseInt(userId), formData);

      // Refresh user data
      const updatedUser = await getUserById(parseInt(userId));
      if (updatedUser) {
        setUser(updatedUser);
      }

      // Show success message and exit edit mode
      alert("Profile updated successfully!");
      setIsEditing(false);
    } catch (error) {
      // Show error if something went wrong
      alert(
        "Error updating profile. Please make sure the JSON server is running (npm run server)"
      );
      console.error("Profile update error:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6B21A8] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Profile</h1>
          <p className="text-gray-600">Manage your account information</p>
        </div>

        {/* Profile Header */}
        <Card className="mb-6 bg-linear-to-br from-[#5B21B6] via-[#6B21A8] to-[#7C3AED] text-white">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl font-bold">
              {user?.fullName?.charAt(0).toUpperCase() || "U"}
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold mb-2">{user?.fullName}</h2>
              <p className="text-purple-100 mb-1">{user?.email}</p>
              <p className="text-purple-100">
                Member since {new Date(user?.joinDate).toLocaleDateString()}
              </p>
            </div>
            <Button
              variant="secondary"
              onClick={() => setIsEditing(!isEditing)}
              className="bg-white text-[#6B21A8] hover:bg-purple-50"
            >
              {isEditing ? "Cancel" : "Edit Profile"}
            </Button>
          </div>
        </Card>

        {/* Profile Information */}
        <Card>
          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Full Name"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                error={errors.fullName}
              />

              <Input
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />

              <Input
                label="Phone Number"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B21A8] focus:border-transparent transition-all"
                />
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Save Changes
              </Button>
            </form>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Personal Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Full Name</p>
                    <p className="text-lg font-medium text-gray-800">
                      {user?.fullName}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email Address</p>
                    <p className="text-lg font-medium text-gray-800">
                      {user?.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                    <p className="text-lg font-medium text-gray-800">
                      {user?.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Address</p>
                    <p className="text-lg font-medium text-gray-800">
                      {user?.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Account Settings
                </h3>
                <div className="space-y-3">
                  <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <p className="font-medium text-gray-800">Change Password</p>
                    <p className="text-sm text-gray-500">
                      Update your account password
                    </p>
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <p className="font-medium text-gray-800">
                      Security Settings
                    </p>
                    <p className="text-sm text-gray-500">
                      Manage two-factor authentication
                    </p>
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-red-50 rounded-lg hover:bg-red-100 transition-colors text-red-600">
                    <p className="font-medium">Delete Account</p>
                    <p className="text-sm">Permanently delete your account</p>
                  </button>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Profile;
