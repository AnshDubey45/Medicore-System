import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'; 

// Import Context
import { AppContext, AppProvider } from './context/AppContext.jsx';

// Import Components & Pages
import Sidebar from './components/Sidebar.jsx';
import Auth from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Inventory from './pages/Inventory.jsx';
import Billing from './pages/Billing.jsx';
import BillingHistory from './pages/BillingHistory.jsx'; 
import Alerts from './pages/Alerts.jsx';
import Header from './components/Header.jsx';
import AIChatbot from './components/AIChatbot.jsx';

// 1. THE BOUNCER: Protects the internal layout
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useContext(AppContext);
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// 2. THE INTERNAL SHELL: This component sits inside the Provider so it can read context
function AppContent() {
  const { currentUser, logout } = useContext(AppContext);

  return (
    <Routes>
      <Route path="/login" element={
        currentUser ? <Navigate to="/" replace /> : <Auth />
      } />
      <Route path="/*" element={
        <ProtectedRoute>
          <div className="flex h-dvh w-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
            <Sidebar user={currentUser} onLogout={logout} />
            
            <main className="flex-1 flex flex-col min-w-0 h-full relative">
              <Header />
              
              <div className="flex-1 overflow-y-auto p-4 sm:p-8">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/inventory" element={<Inventory />} />
                  <Route path="/billing" element={<Billing />} /> 
                  <Route path="/billing-history" element={<BillingHistory />} />
                  <Route path="/alerts" element={<Alerts />} />
                  {/* Catch-all: send to dashboard if route doesn't exist */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>
              
              <AIChatbot />
            </main>
          </div>
        </ProtectedRoute>
      } />
    </Routes>
  );
}

// 3. Initializes Context and Router
export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  );
}