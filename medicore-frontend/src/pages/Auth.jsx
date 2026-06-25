import React, { useState, useContext } from 'react';
import { Activity, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { AppContext } from '../context/AppContext.jsx';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// 1. Removed the old 'onLogin' prop since we use global Context now
export default function Auth() {
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const [isLoginMode, setIsLoginMode] = useState(true);
  const [error, setError] = useState(''); // Added to show backend errors
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  // 2. Upgraded to async Axios call
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Clear old errors

    const endpoint = isLoginMode ? '/api/auth/login' : '/api/auth/register';

    try {
      // Send the payload to Spring Boot
      const response = await axios.post(`http://localhost:8081${endpoint}`, {
        username: formData.username,
        password: formData.password
      });

      if (isLoginMode) {
        // SUCCESSFUL LOGIN: Save to context and go to dashboard
        login(response.data);
        navigate('/');
      } else {
        // SUCCESSFUL REGISTRATION: Switch to login mode
        alert("Registration successful! Please log in.");
        setIsLoginMode(true);
        setFormData({ ...formData, password: '' }); // Clear password for security
      }
    } catch (err) {
      // If Spring Boot sends back an error (like "Invalid Password" or "Username Taken")
      setError(err.response?.data || 'An error occurred connecting to the server.');
    }
  };

  return (
    <div className="min-h-screen bg-blue-50/50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 mb-4">
          <Activity className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-center text-3xl font-extrabold text-blue-900">
          MediCore
        </h2>
        <p className="mt-2 text-center text-sm text-blue-600 font-medium">
          {isLoginMode ? 'Sign in to manage your inventory' : 'Create your pharmacist account'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl shadow-blue-100/50 sm:rounded-2xl sm:px-10 border border-blue-50">
          
          {/* NEW: Error Message Display */}
          {error && (
            <div className="mb-6 bg-red-50 text-red-600 p-3 rounded-lg text-sm font-bold text-center border border-red-100">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Username Field */}
            <div>
              <label className="block text-sm font-bold text-gray-700">Username</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input required type="text" 
                  value={formData.username} 
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-blue-600 focus:border-blue-600 sm:text-sm transition-colors" 
                  placeholder="Enter your username" 
                />
              </div>
            </div>

            {/* Email Field */}
            {!isLoginMode && (
              <div>
                <label className="block text-sm font-bold text-gray-700">Email Address</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input required type="email" 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-blue-600 focus:border-blue-600 sm:text-sm transition-colors" 
                    placeholder="you@example.com" 
                  />
                </div>
              </div>
            )}

            {/* Password Field */}
            <div>
              <label className="block text-sm font-bold text-gray-700">Password</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input required type="password" 
                  value={formData.password} 
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-blue-600 focus:border-blue-600 sm:text-sm transition-colors" 
                  placeholder="••••••••" 
                />
              </div>
            </div>

            <div>
              <button type="submit" className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 transition-all">
                {isLoginMode ? 'Sign In' : 'Create Account'}
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <button 
              type="button"
              onClick={() => {
                setIsLoginMode(!isLoginMode);
                setError(''); // Clear errors when switching modes
              }} 
              className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors"
            >
              {isLoginMode ? "Don't have an account? Register here." : "Already have an account? Sign in."}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}