import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Input from '../components/Input';
// Import API function to get user's transactions
import { getUserTransactions } from '../utils/api';

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  // useEffect runs when the component loads
  // It fetches all transactions for the current user from JSON server
  useEffect(() => {
    // Get the current user's ID from sessionStorage
    const userId = sessionStorage.getItem('userId');
    
    if (userId) {
      // Fetch user's transactions from JSON server
      getUserTransactions(parseInt(userId)).then((userTransactions) => {
        setTransactions(userTransactions);
        setFilteredTransactions(userTransactions);
        setIsLoading(false);
      });
    } else {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let filtered = transactions;

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(t => t.type === filterType);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(t =>
        (t.recipient && t.recipient.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (t.sender && t.sender.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (t.network && t.network.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (t.billType && t.billType.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredTransactions(filtered);
  }, [searchTerm, filterType, transactions]);

  const getTransactionIcon = (transaction) => {
    if (transaction.category === 'received') return '↓';
    if (transaction.category === 'sent') return '↑';
    if (transaction.type === 'airtime') return '📱';
    if (transaction.type === 'bills') return '🧾';
    return '💳';
  };

  const getTransactionColor = (transaction) => {
    if (transaction.category === 'received') return 'bg-green-100 text-green-600';
    if (transaction.category === 'sent') return 'bg-red-100 text-red-600';
    return 'bg-purple-100 text-purple-600';
  };

  const getTransactionTitle = (transaction) => {
    if (transaction.type === 'transfer') {
      return transaction.category === 'sent' 
        ? `Sent to ${transaction.recipient || 'Unknown'}` 
        : `Received from ${transaction.sender || 'Unknown'}`;
    }
    if (transaction.type === 'airtime') {
      return `${transaction.network || 'Airtime'} - ${transaction.phoneNumber || ''}`;
    }
    if (transaction.type === 'bills') {
      return `${transaction.billType || 'Bill'} - ${transaction.customerId || ''}`;
    }
    return 'Transaction';
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Transaction History</h1>
          <p className="text-gray-600">View all your transactions</p>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="Search"
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Type
              </label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B21A8] focus:border-transparent"
              >
                <option value="all">All Transactions</option>
                <option value="transfer">Transfers</option>
                <option value="airtime">Airtime</option>
                <option value="bills">Bills</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Transactions List */}
        <Card>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-20 bg-gray-100 rounded animate-pulse"></div>
              ))}
            </div>
          ) : filteredTransactions.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-gray-500 text-lg">No transactions found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${getTransactionColor(transaction)}`}>
                      {getTransactionIcon(transaction)}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{getTransactionTitle(transaction)}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <p className="text-sm text-gray-500">{transaction.date}</p>
                        <p className="text-sm text-gray-500">{transaction.time}</p>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          transaction.status === 'completed' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {transaction.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`text-right ${
                    transaction.category === 'received' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <p className="font-bold text-lg">
                      {transaction.category === 'received' ? '+' : '-'}₦{transaction.amount.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default TransactionHistory;

