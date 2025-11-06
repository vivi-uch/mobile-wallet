import React, { useState, useEffect } from "react";
// useNavigate is a hook that lets us navigate to different pages
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
// Import API functions to get user data and transactions
import { getUserById, getUserTransactions } from "../utils/api";

const Dashboard = () => {
  // useNavigate() gives us a function to navigate to different pages
  const navigate = useNavigate();

  // useState stores the wallet balance
  const [walletBalance, setWalletBalance] = useState(0);

  // useState stores the list of recent transactions
  const [recentTransactions, setRecentTransactions] = useState([]);

  // useState tells us if we're loading data
  const [isLoading, setIsLoading] = useState(true);

  // useEffect runs when the component loads
  // It fetches the user's balance and transactions from JSON server
  useEffect(() => {
    // Get the current user's ID from sessionStorage
    const userId = sessionStorage.getItem("userId");

    if (userId) {
      // Fetch user data to get wallet balance
      getUserById(parseInt(userId)).then((user) => {
        if (user) {
          setWalletBalance(user.walletBalance || 0);
        }
      });

      // Fetch user's transactions
      getUserTransactions(parseInt(userId)).then((transactions) => {
        // Show only the 5 most recent transactions
        const recent = transactions.slice(0, 5);
        setRecentTransactions(recent);
        setIsLoading(false);
      });
    } else {
      setIsLoading(false);
    }
  }, []); // Empty array means this runs once when page loads

  const quickActions = [
    {
      icon: "💰",
      label: "Transfer",
      path: "/transfer",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: "📱",
      label: "Airtime",
      path: "/airtime",
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      icon: "🧾",
      label: "Bills",
      path: "/bills",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: "📊",
      label: "History",
      path: "/transactions",
      color: "bg-blue-100 text-blue-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
          <p className="text-gray-600">
            Welcome back! Here's your account overview.
          </p>
        </div>

        {/* Wallet Balance Card */}
        <Card className="mb-6 bg-linear-to-br from-[#5B21B6] via-[#6B21A8] to-[#7C3AED] text-white relative overflow-hidden">
          {/* Decorative gradient shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-300/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-400/20 rounded-full blur-3xl"></div>

          <div className="relative text-center">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-purple-100 text-sm mb-1">Balance</p>
                {isLoading ? (
                  <div className="h-12 bg-white/20 rounded animate-pulse w-32"></div>
                ) : (
                  <h2 className="text-4xl md:text-5xl font-bold">
                    ₦
                    {walletBalance.toLocaleString("en-NG", {
                      minimumFractionDigits: 2,
                    })}
                  </h2>
                )}
              </div>
              <div className="text-right">
                <p className="text-purple-100 text-sm mb-1">Card</p>
                <p className="text-white font-semibold">M-Wallet</p>
              </div>
            </div>

            <div className="flex justify-center space-x-4 mt-6">
              <Button
                variant="secondary"
                onClick={() => navigate("/transfer")}
                className="bg-white text-[#6B21A8] hover:bg-purple-50"
              >
                Send Money
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/transactions")}
                className="border-white text-white hover:bg-white/10"
              >
                View History
              </Button>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Card
                key={action.path}
                onClick={() => navigate(action.path)}
                className="text-center hover:scale-105 transition-transform cursor-pointer"
              >
                <div
                  className={`w-16 h-16 ${action.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-3`}
                >
                  {action.icon}
                </div>
                <p className="font-semibold text-gray-800">{action.label}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Recent Transactions
            </h2>
            <button
              onClick={() => navigate("/transactions")}
              className="text-[#6B21A8] font-semibold hover:underline"
            >
              View All
            </button>
          </div>

          <Card>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-16 bg-gray-100 rounded animate-pulse"
                  ></div>
                ))}
              </div>
            ) : recentTransactions.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No transactions yet
              </p>
            ) : (
              <div className="space-y-4">
                {recentTransactions.map((transaction) => {
                  // Determine transaction type for display
                  const isReceived = transaction.category === "received";
                  const isSent = transaction.category === "sent";

                  // Get the transaction title based on type
                  let transactionTitle = "Transaction";
                  if (transaction.type === "transfer") {
                    transactionTitle = isReceived
                      ? `Received from ${transaction.sender || "Unknown"}`
                      : `Sent to ${transaction.recipient || "Unknown"}`;
                  } else if (transaction.type === "airtime") {
                    transactionTitle = `${transaction.network || "Airtime"} - ${
                      transaction.phoneNumber || ""
                    }`;
                  } else if (transaction.type === "bills") {
                    transactionTitle = `${
                      transaction.billType || "Bill"
                    } Payment`;
                  }

                  return (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            isReceived
                              ? "bg-green-100 text-green-600"
                              : isSent
                              ? "bg-red-100 text-red-600"
                              : "bg-purple-100 text-purple-600"
                          }`}
                        >
                          {isReceived
                            ? "↓"
                            : isSent
                            ? "↑"
                            : transaction.type === "airtime"
                            ? "📱"
                            : "🧾"}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">
                            {transactionTitle}
                          </p>
                          <p className="text-sm text-gray-500">
                            {transaction.date}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`font-bold ${
                          isReceived ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {isReceived ? "+" : "-"}₦
                        {transaction.amount.toLocaleString()}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
