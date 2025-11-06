import React, { useState } from 'react';
// useNavigate is a hook that lets us navigate to different pages
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
// Import API functions to get user data, update balance, and create transaction
import { getUserById, updateUserBalance, createTransaction } from '../utils/api';

const Transfer = () => {
  // useNavigate() gives us a function to navigate to different pages
  const navigate = useNavigate();
  
  // useState stores the form data (account number, bank, amount, description)
  const [formData, setFormData] = useState({
    accountNumber: '',
    bank: '',
    amount: '',
    description: '',
  });
  
  // errors stores validation errors
  const [errors, setErrors] = useState({});
  
  // isLoading tells us if we're processing the transfer
  const [isLoading, setIsLoading] = useState(false);

  const banks = [
    'Access Bank',
    'GTBank',
    'Zenith Bank',
    'First Bank',
    'UBA',
    'Fidelity Bank',
    'Stanbic IBTC',
    'Union Bank',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = async () => {
    const newErrors = {};

    if (!formData.accountNumber.trim()) {
      newErrors.accountNumber = 'Account number is required';
    } else if (formData.accountNumber.length < 10) {
      newErrors.accountNumber = 'Account number must be at least 10 digits';
    }

    if (!formData.bank) {
      newErrors.bank = 'Please select a bank';
    }

    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    } else {
      // Check if user has enough balance
      const userId = sessionStorage.getItem('userId');
      if (userId) {
        const user = await getUserById(parseInt(userId));
        if (user && user.walletBalance < parseFloat(formData.amount)) {
          newErrors.amount = 'Insufficient balance';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    // Prevent form from submitting normally
    e.preventDefault();
    
    // Validate the form (this also checks if user has enough balance)
    const isValid = await validateForm();
    if (!isValid) {
      return;
    }

    setIsLoading(true);
    
    try {
      // Get the current user's ID
      const userId = sessionStorage.getItem('userId');
      if (!userId) {
        alert('Please login to continue');
        navigate('/login');
        return;
      }
      
      // Get current user data to check balance
      const user = await getUserById(parseInt(userId));
      if (!user) {
        alert('User not found');
        return;
      }
      
      const transferAmount = parseFloat(formData.amount);
      
      // Check if user has enough balance
      if (user.walletBalance < transferAmount) {
        setErrors({ amount: 'Insufficient balance' });
        setIsLoading(false);
        return;
      }
      
      // Calculate new balance after transfer
      const newBalance = user.walletBalance - transferAmount;
      
      // Update user's balance in JSON server
      await updateUserBalance(parseInt(userId), newBalance);
      
      // Create transaction record in JSON server
      await createTransaction({
        userId: parseInt(userId),
        type: 'transfer',
        category: 'sent',
        amount: transferAmount,
        recipient: `Account ${formData.accountNumber}`,
        recipientAccount: formData.accountNumber,
        bank: formData.bank,
        description: formData.description || 'Money transfer',
      });
      
      // Show success message and go to dashboard
      alert('Transfer successful!');
      navigate('/dashboard');
    } catch (error) {
      // Show error if something went wrong
      alert('Error processing transfer. Please make sure the JSON server is running (npm run server)');
      console.error('Transfer error:', error);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-[#6B21A8] mb-4"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Transfer Money</h1>
          <p className="text-gray-600">Send money to any bank account</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Account Number"
              name="accountNumber"
              type="text"
              placeholder="1234567890"
              value={formData.accountNumber}
              onChange={handleChange}
              error={errors.accountNumber}
            />

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bank
              </label>
              <select
                name="bank"
                value={formData.bank}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B21A8] focus:border-transparent transition-all ${
                  errors.bank ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select a bank</option>
                {banks.map((bank) => (
                  <option key={bank} value={bank}>
                    {bank}
                  </option>
                ))}
              </select>
              {errors.bank && (
                <p className="mt-1 text-sm text-red-500">{errors.bank}</p>
              )}
            </div>

            <Input
              label="Amount (₦)"
              name="amount"
              type="number"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
              error={errors.amount}
              min="1"
              step="0.01"
            />

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Add a note about this transfer"
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B21A8] focus:border-transparent transition-all"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : 'Transfer Money'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Transfer;

