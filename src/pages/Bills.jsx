import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const Bills = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    billType: '',
    customerId: '',
    amount: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const billTypes = [
    { value: 'electricity', label: 'Electricity', icon: '⚡' },
    { value: 'water', label: 'Water', icon: '💧' },
    { value: 'cable', label: 'Cable TV', icon: '📺' },
    { value: 'internet', label: 'Internet', icon: '🌐' },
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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.billType) {
      newErrors.billType = 'Please select a bill type';
    }

    if (!formData.customerId.trim()) {
      newErrors.customerId = 'Customer ID/Meter Number is required';
    }

    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // TODO: API call to pay bill
    setTimeout(() => {
      setIsLoading(false);
      alert('Bill payment successful!');
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-[#1A73E8] mb-4"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Pay Bills</h1>
          <p className="text-gray-600">Pay your utility bills easily</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bill Type
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {billTypes.map((bill) => (
                  <button
                    key={bill.value}
                    type="button"
                    onClick={() => handleChange({ target: { name: 'billType', value: bill.value } })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.billType === bill.value
                        ? 'border-[#1A73E8] bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">{bill.icon}</div>
                    <p className="font-semibold text-gray-800 text-sm">{bill.label}</p>
                  </button>
                ))}
              </div>
              {errors.billType && (
                <p className="mt-1 text-sm text-red-500">{errors.billType}</p>
              )}
            </div>

            <Input
              label={
                formData.billType === 'electricity' ? 'Meter Number' :
                formData.billType === 'water' ? 'Account Number' :
                formData.billType === 'cable' ? 'Smart Card Number' :
                formData.billType === 'internet' ? 'Account Number' :
                'Customer ID'
              }
              name="customerId"
              type="text"
              placeholder="Enter customer ID"
              value={formData.customerId}
              onChange={handleChange}
              error={errors.customerId}
            />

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

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : 'Pay Bill'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Bills;

