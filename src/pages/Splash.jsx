import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const userId = sessionStorage.getItem("userId");
    if (userId) {
      navigate("/dashboard");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-[#5B21B6] to-[#6B21A8] px-4">
      <div className="text-center space-y-8 max-w-md">
        {/* Title */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Welcome to M-Wallet
          </h1>
          <p className="text-xl text-purple-100">
            Your secure digital wallet for seamless transactions
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 pt-8">
          <div className="text-center">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl mb-2">
              <svg
                className="w-8 h-8 mx-auto text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-sm text-purple-100">Transfer</p>
          </div>
          <div className="text-center">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl mb-2">
              <svg
                className="w-8 h-8 mx-auto text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <p className="text-sm text-purple-100">Airtime</p>
          </div>
          <div className="text-center">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl mb-2">
              <svg
                className="w-8 h-8 mx-auto text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <p className="text-sm text-purple-100">Bills</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-8">
          <Button
            variant="secondary"
            className="w-full py-4 text-lg"
            onClick={() => navigate("/signup")}
          >
            Get Started
          </Button>
          <Button
            variant="outline"
            className="w-full py-4 text-lg border-white text-white hover:bg-white/10"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Splash;
