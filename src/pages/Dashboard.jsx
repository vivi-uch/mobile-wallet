import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const Dashboard = () => {
  const navigate = useNavigate();
  const [walletBalance, setWalletBalance] = useState(0);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch wallet balance and transactions from API
    // Simulate API call
    setTimeout(() => {
      setWalletBalance(50000.00);
      setRecentTransactions([
        { id: 1, type: 'sent', amount: 5000, recipient: 'John Doe', date: '2024-01-15' },
        { id: 2, type: 'received', amount: 10000, sender: 'Jane Smith', date: '2024-01-14' },
        { id: 3, type: 'airtime', amount: 500, network: 'MTN', date: '2024-01-13' },
      ]);
      setIsLoading(false);
    }, 500);
  }, []);

  const quickActions = [
    { icon: '💰', label: 'Transfer', path: '/transfer', color: 'bg-blue-100 text-blue-600' },
    { icon: '📱', label: 'Airtime', path: '/airtime', color: 'bg-yellow-100 text-yellow-600' },
    { icon: '🧾', label: 'Bills', path: '/bills', color: 'bg-green-100 text-green-600' },
    { icon: '📊', label: 'History', path: '/transactions', color: 'bg-purple-100 text-purple-600' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your account overview.</p>
        </div>

        {/* Wallet Balance Card */}
        <Card className="mb-6 bg-gradient-to-br from-[#1A73E8] to-blue-600 text-white">
          <div className="text-center">
            <p className="text-blue-100 mb-2">Total Balance</p>
            {isLoading ? (
              <div className="h-12 bg-white/20 rounded animate-pulse"></div>
            ) : (
              <h2 className="text-5xl font-bold mb-4">
                ₦{walletBalance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
              </h2>
            )}
            <div className="flex justify-center space-x-4 mt-6">
              <Button
                variant="secondary"
                onClick={() => navigate('/transfer')}
                className="bg-white text-[#1A73E8] hover:bg-blue-50"
              >
                Send Money
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/transactions')}
                className="border-white text-white hover:bg-white/10"
              >
                View History
              </Button>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Card
                key={action.path}
                onClick={() => navigate(action.path)}
                className="text-center hover:scale-105 transition-transform cursor-pointer"
              >
                <div className={`w-16 h-16 ${action.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-3`}>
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
            <h2 className="text-xl font-semibold text-gray-800">Recent Transactions</h2>
            <button
              onClick={() => navigate('/transactions')}
              className="text-[#1A73E8] font-semibold hover:underline"
            >
              View All
            </button>
          </div>

          <Card>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-16 bg-gray-100 rounded animate-pulse"></div>
                ))}
              </div>
            ) : recentTransactions.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No transactions yet</p>
            ) : (
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        transaction.type === 'received' ? 'bg-green-100 text-green-600' :
                        transaction.type === 'sent' ? 'bg-red-100 text-red-600' :
                        'bg-blue-100 text-blue-600'
                      }`}>
                        {transaction.type === 'received' ? '↓' :
                         transaction.type === 'sent' ? '↑' : '📱'}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">
                          {transaction.recipient || transaction.sender || transaction.network || 'Transaction'}
                        </p>
                        <p className="text-sm text-gray-500">{transaction.date}</p>
                      </div>
                    </div>
                    <div className={`font-bold ${
                      transaction.type === 'received' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'received' ? '+' : '-'}₦{transaction.amount.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

