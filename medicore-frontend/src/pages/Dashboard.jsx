// File: src/pages/Dashboard.jsx
import React, { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { DollarSign, Users, ShoppingCart, TrendingUp } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

export default function Dashboard() {
  // 1. Bring in BOTH bills and medicines from Oracle via Context
  const { bills, medicines } = useContext(AppContext);

  // OPTIMIZATION 1: Top-Level Metrics
  const { totalRevenue, totalOrders, uniqueCustomers } = useMemo(() => {
    return {
      totalRevenue: bills.reduce((sum, b) => sum + b.total, 0),
      totalOrders: bills.length,
      uniqueCustomers: new Set(bills.map(b => b.customer)).size
    };
  }, [bills]);

  // OPTIMIZATION 2: Synchronize Sales Analytics with Oracle Bills
  const salesData = useMemo(() => {
    const monthlySales = {
      Jan: 0, Feb: 0, Mar: 0, Apr: 0, May: 0, Jun: 0,
      Jul: 0, Aug: 0, Sep: 0, Oct: 0, Nov: 0, Dec: 0
    };

    bills.forEach(bill => {
      const date = new Date(bill.date);
      const monthStr = date.toLocaleString('en-US', { month: 'short' });
      if (monthlySales[monthStr] !== undefined) {
        
        monthlySales[monthStr] += Number(bill.total) || 0; 
      }
    });

    return Object.keys(monthlySales).map(month => ({
      month,
      sales: monthlySales[month]
    }));
  }, [bills]);

  // OPTIMIZATION 3: Synchronize Top Selling with Real Data
  const topSellingData = useMemo(() => {
    if (!medicines || medicines.length === 0) return [];

    // 1. FILTER: Only look at medicines that have actually been sold! 
    const actuallySold = medicines.filter(med => (med.sold || 0) > 0);

    // 2. SORT: Order them from highest sales to lowest, and take the top 4
    const sortedMeds = actuallySold.sort((a, b) => b.sold - a.sold).slice(0, 4);

    const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f43f5e'];

    return sortedMeds.map((med, index) => ({
      name: med.name.split(' ')[0], 
      amount: med.sold,
      color: colors[index % colors.length]
    }));
  }, [medicines]);

  // Reusable UI Card Component
  const SummaryCard = ({ title, value, icon: Icon, trend, bgColor, textColor }) => (
    <div className={`p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between ${bgColor}`}>
      <div className="flex justify-between items-start">
        <div className={`p-3 rounded-xl ${textColor} bg-white/50 backdrop-blur-sm`}>
          <Icon className="w-6 h-6" />
        </div>
        <span className="flex items-center text-sm font-bold bg-white/50 px-2 py-1 rounded-lg">
          <TrendingUp className="w-4 h-4 mr-1 text-green-600" />
          {trend}
        </span>
      </div>
      <div className="mt-4">
        <h3 className="text-gray-600 text-sm font-bold">{title}</h3>
        <p className={`text-3xl font-extrabold mt-1 ${textColor}`}>{value}</p>
        <p className="text-xs text-gray-500 mt-1 font-medium">Lifetime Statistics</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 w-full max-w-full">
      {/* TOP ROW: Dynamic Analytics Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <SummaryCard
          title="Total Revenue"
          value={`₹${totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
          icon={DollarSign}
          trend="+12%"
          bgColor="bg-gradient-to-br from-blue-500 to-blue-600"
          textColor="text-white"
        />
        <SummaryCard
          title="Total Customers"
          value={uniqueCustomers}
          icon={Users}
          trend="+5%"
          bgColor="bg-white"
          textColor="text-blue-900"
        />
        <SummaryCard
          title="Total Orders"
          value={totalOrders}
          icon={ShoppingCart}
          trend="+10%"
          bgColor="bg-white"
          textColor="text-blue-900"
        />
      </div>

      {/* GRAPH ROW - This grid container needs to be closed */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Sales Analytics Chart */}
        <div className="xl:col-span-2 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 min-w-0">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h2 className="text-lg font-extrabold text-gray-800">Sales Analytics</h2>
          </div>
          <div className="h-72 w-full"> 
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="sales" radius={[4, 4, 0, 0]}>
                  {salesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === new Date().getMonth() ? '#2563eb' : '#a855f7'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

       {/* Top Selling Chart */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 min-w-0">
          <div className="mb-6">
            <h2 className="text-lg font-extrabold text-gray-800">Top Selling</h2>
          </div>
          
          {/* FIX: Removed overflow-x-auto and min-w to let Recharts calculate width perfectly */}
          <div className="h-72 w-full"> 
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topSellingData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                  {topSellingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
      </div> {/* <-- THIS CLOSING DIV WAS MISSING */}
    </div>
  );
}