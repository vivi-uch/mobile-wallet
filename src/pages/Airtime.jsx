import React, { useState } from 'react';
// useNavigate is a hook that lets us navigate to different pages
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
// Import API functions to get user data, update balance, and create transaction
import { getUserById, updateUserBalance, createTransaction } from '../utils/api';

const Airtime = () => {
  // useNavigate() gives us a function to navigate to different pages
  const navigate = useNavigate();
  
  // useState stores the form data (phone number, network, amount)
  const [formData, setFormData] = useState({
    phoneNumber: '',
    network: '',
    amount: '',
  });
  
  // errors stores validation errors
  const [errors, setErrors] = useState({});
  
  // isLoading tells us if we're processing the airtime purchase
  const [isLoading, setIsLoading] = useState(false);

  const networks = [
    { value: 'mtn', label: 'MTN', color: 'bg-yellow-100 text-yellow-700' },
    { value: 'airtel', label: 'Airtel', color: 'bg-red-100 text-red-700' },
    { value: 'glo', label: 'Glo', color: 'bg-green-100 text-green-700' },
    { value: '9mobile', label: '9mobile', color: 'bg-emerald-100 text-emerald-700' },
  ];

  const quickAmounts = [100, 200, 500, 1000, 2000, 5000];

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

  const handleQuickAmount = (amount) => {
    setFormData(prev => ({
      ...prev,
      amount: amount.toString()
    }));
  };

  const validateForm = async () => {
    const newErrors = {};

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (formData.phoneNumber.length < 11) {
      newErrors.phoneNumber = 'Phone number must be at least 11 digits';
    }

    if (!formData.network) {
      newErrors.network = 'Please select a network';
    }

    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (parseFloat(formData.amount) < 50) {
      newErrors.amount = 'Minimum amount is ₦50';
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
      
      const airtimeAmount = parseFloat(formData.amount);
      
      // Check if user has enough balance
      if (user.walletBalance < airtimeAmount) {
        setErrors({ amount: 'Insufficient balance' });
        setIsLoading(false);
        return;
      }
      
      // Calculate new balance after airtime purchase
      const newBalance = user.walletBalance - airtimeAmount;
      
      // Update user's balance in JSON server
      await updateUserBalance(parseInt(userId), newBalance);
      
      // Create transaction record in JSON server
      await createTransaction({
        userId: parseInt(userId),
        type: 'airtime',
        category: 'purchase',
        amount: airtimeAmount,
        network: formData.network.toUpperCase(),
        phoneNumber: formData.phoneNumber,
      });
      
      // Show success message and go to dashboard
      alert('Airtime purchased successfully!');
      navigate('/dashboard');
    } catch (error) {
      // Show error if something went wrong
      alert('Error purchasing airtime. Please make sure the JSON server is running (npm run server)');
      console.error('Airtime purchase error:', error);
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
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Buy Airtime</h1>
          <p className="text-gray-600">Top up your phone or someone else's</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Phone Number"
              name="phoneNumber"
              type="tel"
              placeholder="08012345678"
              value={formData.phoneNumber}
              onChange={handleChange}
              error={errors.phoneNumber}
            />

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Network
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {networks.map((network) => (
                  <button
                    key={network.value}
                    type="button"
                    onClick={() => handleChange({ target: { name: 'network', value: network.value } })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.network === network.value
                        ? 'border-[#6B21A8] bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    } ${network.color}`}
                  >
                    <p className="font-semibold">{network.label}</p>
                  </button>
                ))}
              </div>
              {errors.network && (
                <p className="mt-1 text-sm text-red-500">{errors.network}</p>
              )}
            </div>

            <div className="mb-4">
              <Input
                label="Amount (₦)"
                name="amount"
                type="number"
                placeholder="0.00"
                value={formData.amount}
                onChange={handleChange}
                error={errors.amount}
                min="50"
                step="1"
              />
              
              <div className="mt-2">
                <p className="text-sm text-gray-600 mb-2">Quick Select:</p>
                <div className="flex flex-wrap gap-2">
                  {quickAmounts.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => handleQuickAmount(amount)}
                      className={`px-4 py-2 rounded-lg border transition-all ${
                        formData.amount === amount.toString()
                          ? 'border-[#6B21A8] bg-purple-50 text-[#6B21A8]'
                          : 'border-gray-300 text-gray-700 hover:border-[#6B21A8]'
                      }`}
                    >
                      ₦{amount}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : 'Buy Airtime'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Airtime;

