// File: src/components/Sidebar.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom'; 
import { Pill, LayoutDashboard, Receipt, AlertTriangle, Activity, LogOut, ChevronLeft, ChevronRight, BrainCircuit, History } from 'lucide-react';

export default function Sidebar({ user, onLogout }) {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(true);

  const currentUser = user;

  const NavItem = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <Link 
        to={to} 
        className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
          isActive ? 'bg-blue-50 text-blue-700 font-bold' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 font-medium'
        }`}
        title={!isExpanded ? label : ""}
      >
        <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-600'}`} />
        {isExpanded && <span className="whitespace-nowrap transition-opacity duration-300">{label}</span>}
      </Link>
    );
  };

  return (
    <aside className={`${isExpanded ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 flex flex-col h-screen transition-all duration-300 relative z-20`}>
      <button onClick={() => setIsExpanded(!isExpanded)} className="absolute -right-3.5 top-9 bg-white border border-gray-200 text-gray-500 hover:text-blue-600 rounded-full p-1.5 shadow-sm transition-colors z-50 flex items-center justify-center">
        {isExpanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      <div className={`h-20 flex items-center border-b border-gray-100 overflow-hidden ${isExpanded ? 'px-6' : 'px-0 justify-center'}`}>
        <Activity className="w-8 h-8 text-blue-600 flex-shrink-0" />
        {isExpanded && <h1 className="ml-3 text-2xl font-extrabold text-blue-900 tracking-tight whitespace-nowrap">MediCore</h1>}
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto overflow-x-hidden">
        <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
        <NavItem to="/inventory" icon={Pill} label="Inventory" />
        <NavItem to="/billing" icon={Receipt} label="Billing POS" />
        <NavItem to="/billing-history" icon={History} label="Billing History" />
        <NavItem to="/alerts" icon={AlertTriangle} label="Alerts & Expiry" />
      </nav>

      <div className="p-4 border-t border-gray-100">
        {isExpanded ? (
          <div className="flex flex-col">
            <div className="flex items-center space-x-3 mb-5 px-2">
              <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-lg flex-shrink-0">
                {currentUser.username.charAt(0).toUpperCase()}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-gray-900 truncate">{currentUser.username}</p>
                <p className="text-sm text-blue-600 font-medium capitalize truncate">{currentUser.role}</p>
              </div>
            </div>
            <button onClick={onLogout} className="flex items-center text-sm font-bold text-gray-600 hover:text-red-600 transition-colors w-full px-2 py-2 rounded-lg hover:bg-red-50">
              <LogOut className="w-5 h-5 mr-3" /> Logout
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-5">
            <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-lg" title={currentUser.username}>
              {currentUser.username.charAt(0).toUpperCase()}
            </div>
            <button onClick={onLogout} className="text-gray-400 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-red-50" title="Logout">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}