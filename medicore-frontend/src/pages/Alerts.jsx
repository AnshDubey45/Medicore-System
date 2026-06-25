// File: src/pages/Alerts.jsx
import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { AlertTriangle } from 'lucide-react';

export default function Alerts() {
  const { medicines } = useContext(AppContext);

  // 1. Filter Low Stock
  const lowStock = medicines.filter(m => m.quantity < 10);
  
  // 2. Filter Expiring Soon (Within next 30 days)
  const today = new Date();
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(today.getDate() + 30);
  
  const expiringSoon = medicines.filter(m => {
    const expDate = new Date(m.expiry);
    // It must be before the 30-day mark, but AFTER today (not already expired)
    return expDate <= thirtyDaysFromNow && expDate >= today;
  });

  return (
    <div className="p-8 w-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Alerts & Expiry</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Low Stock Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-red-200 overflow-hidden">
          <div className="bg-red-50 p-4 border-b border-red-100 flex items-center">
            <AlertTriangle className="text-red-600 w-5 h-5 mr-2" />
            <h3 className="font-bold text-red-900">Low Stock Alerts (Qty &lt; 10)</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {lowStock.map(med => (
              <li key={med.id} className="p-4 flex justify-between items-center hover:bg-gray-50">
                <span className="font-bold text-gray-900">{med.name}</span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 border border-red-200">
                  {med.quantity} left
                </span>
              </li>
            ))}
            {lowStock.length === 0 && <li className="p-6 text-center text-gray-500">Stock levels look good!</li>}
          </ul>
        </div>

        {/* Expiring Soon Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-200 overflow-hidden">
          <div className="bg-orange-50 p-4 border-b border-orange-100 flex items-center">
            <AlertTriangle className="text-orange-600 w-5 h-5 mr-2" />
            <h3 className="font-bold text-orange-900">Expiring Soon (Next 30 Days)</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {expiringSoon.map(med => (
              <li key={med.id} className="p-4 flex justify-between items-center hover:bg-gray-50">
                <span className="font-bold text-gray-900">{med.name}</span>
                <span className="text-sm font-bold text-orange-600">Exp: {med.expiry}</span>
              </li>
            ))}
            {expiringSoon.length === 0 && <li className="p-6 text-center text-gray-500">No medicines expiring soon.</li>}
          </ul>
        </div>

      </div>
    </div>
  );
}