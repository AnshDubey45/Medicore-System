// File: src/pages/BillingHistory.jsx
import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { FileText, Search } from 'lucide-react';

export default function BillingHistory() {
  // Read real-time synchronized invoices array directly from global app context hook
  const { bills } = useContext(AppContext);
  const [filterQuery, setFilterQuery] = useState('');

  // Process instant localized text searches on the dynamic stack
  const filteredBills = bills.filter(bill => 
    bill.id.toLowerCase().includes(filterQuery.toLowerCase()) ||
    bill.customer.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 min-h-[80vh]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Billing History</h1>
          
        </div>
        
        <div className="relative w-full sm:w-auto">
          <Search className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search invoice or customer..." 
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-100">
              <th className="p-4 font-bold rounded-tl-lg">Invoice ID</th>
              <th className="p-4 font-bold">Date Issued</th>
              <th className="p-4 font-bold">Client / Customer</th>
              <th className="p-4 font-bold">Units Sold</th>
              <th className="p-4 font-bold">Total Amount</th>
              <th className="p-4 font-bold rounded-tr-lg">Transaction Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredBills.map((bill) => (
              <tr key={bill.id} className="border-b border-gray-50 hover:bg-blue-50/30 transition-colors">
                <td className="p-4 font-bold text-blue-600 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  {bill.id}
                </td>
                <td className="p-4 text-sm text-gray-600">{bill.date}</td>
                <td className="p-4 text-sm font-semibold text-gray-800">{bill.customer}</td>
                <td className="p-4 text-sm text-gray-600">{bill.itemsCount} units</td>
                <td className="p-4 font-extrabold text-gray-900">₹{bill.total.toFixed(2)}</td>
                <td className="p-4">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
                    {bill.status}
                  </span>
                </td>
              </tr>
            ))}
            {filteredBills.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-12 text-gray-400 font-medium">
                  No corresponding sales records found in system context.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}