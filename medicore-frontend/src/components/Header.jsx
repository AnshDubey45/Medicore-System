// File: src/components/Header.jsx
import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { Search, Bell, X, AlertCircle, Package } from 'lucide-react';

export default function Header() {
  const { medicines } = useContext(AppContext);
  
  // States for Search and Notifications
  const [searchQuery, setSearchQuery] = useState('');
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  
  // Real-time computation of low stock items
  const lowStockMeds = medicines.filter(med => med.quantity < 10);
  
  // Search logic
  const searchResults = searchQuery.trim() === '' 
    ? [] 
    : medicines.filter(med => med.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <>
      <header className="bg-white h-20 border-b border-gray-100 flex items-center justify-between px-8 shadow-sm z-10 sticky top-0">
        <h2 className="text-xl font-bold text-blue-900">MediCore Management System</h2>
        
        <div className="flex items-center space-x-6">
          {/* Search Bar Container */}
          <div className="relative z-10">
            <div className="relative flex items-center">
              <Search className="absolute left-3 w-5 h-5 text-gray-400" />
              <input 
                type="text"
                placeholder="Search inventory..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full w-64 focus:w-80 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {searchResults.length > 0 && (
              <div className="absolute top-12 left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden max-h-64 overflow-y-auto">
                <ul className="divide-y divide-gray-100">
                  {searchResults.map(med => (
                    <li key={med.id} className="p-3 hover:bg-blue-50 transition-colors cursor-pointer flex justify-between">
                      <div>
                        <p className="text-sm font-bold text-gray-800">{med.name}</p>
                        <p className="text-xs text-gray-500">Batch: {med.batch}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-blue-600">₹{med.price}</p>
                        <p className={`text-xs font-medium ${med.quantity < 10 ? 'text-red-500' : 'text-green-500'}`}>
                          Stock: {med.quantity}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Notification Button */}
          <button 
            onClick={() => setIsNotificationOpen(true)}
            className="relative p-2 text-gray-400 hover:text-blue-600 transition-colors focus:outline-none"
          >
            <Bell className="w-6 h-6" />
            {/* Pulsing Red Dot if there are low stock items */}
            {lowStockMeds.length > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 border-2 border-white"></span>
              </span>
            )}
          </button>
        </div>
      </header>

      {/* --- RIGHT SLIDING NOTIFICATION DRAWER --- */}
      
      {/* 1. Dark Overlay (Clicks outside drawer close it) */}
      {isNotificationOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsNotificationOpen(false)}
        />
      )}

      {/* 2. The Drawer Itself */}
      <div 
        className={`fixed top-0 right-0 h-full w-80 sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col border-l border-gray-100 ${
          isNotificationOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-extrabold text-gray-900">Notifications</h2>
          </div>
          <button 
            onClick={() => setIsNotificationOpen(false)}
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {/* Section Title */}
          <div className="flex items-center space-x-2 px-2 text-sm font-bold text-gray-500 uppercase tracking-wider">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span>Low Stock Alerts</span>
          </div>

          {/* List of Alerts */}
          {lowStockMeds.length > 0 ? (
            <div className="space-y-3">
              {lowStockMeds.map(med => (
                <div key={med.id} className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-start space-x-4">
                  <div className="bg-red-100 p-2 rounded-lg mt-0.5">
                    <Package className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900">{med.name}</p>
                    <p className="text-xs font-medium text-gray-600 mt-0.5">Batch: {med.batch}</p>
                    <p className="text-sm font-bold text-red-600 mt-2">
                      Only {med.quantity} left in stock
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="bg-green-50 p-4 rounded-full mb-4">
                <Bell className="w-8 h-8 text-green-500" />
              </div>
              <p className="text-sm font-bold text-gray-900">All caught up!</p>
              <p className="text-xs text-gray-500 mt-1">Your inventory levels are looking healthy.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}