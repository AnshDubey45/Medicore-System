// File: src/context/AppContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AppContext = createContext();

export function AppProvider({ children }) {
 
  const [medicines, setMedicines] = useState([]);
  const [bills, setBills] = useState([]);
  const [currentUser, setCurrentUser] = useState(() => {
  try {
    const savedUser = localStorage.getItem('medicore_user');
    return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error("Error parsing user from localStorage:", error);
      return null;
    }
  });

const login = (userData) => {
  setCurrentUser(userData);
  localStorage.setItem('medicore_user', JSON.stringify(userData)); // Save to browser memory
};

const logout = () => {
  setCurrentUser(null);
  localStorage.removeItem('medicore_user'); // Delete from browser memory
};
  // FETCH DATA FROM ORACLE ON STARTUP
  useEffect(() => {
    // 1. Fetch Inventory
    axios.get('http://localhost:8081/api/medicines')
      .then(response => setMedicines(response.data))
      .catch(error => console.error("Failed to fetch medicines:", error));

    // 2. Fetch Billing History
    axios.get('http://localhost:8081/api/bills')
      .then(response => {
        const sortedBills = response.data.sort((a, b) => b.id.localeCompare(a.id));
        setBills(sortedBills);
      })
      .catch(error => console.error("Failed to fetch bills:", error));
  }, []);

  // Update local UI instantly when a new transaction is completed
  const addBill = (newBill) => {
    setBills((prevBills) => [newBill, ...prevBills]);
    
    // Decrease the visual stock on the frontend (we will sync this to Oracle's backend next)
    setMedicines((prevMeds) =>
      prevMeds.map((med) => {
        const itemSold = newBill.items?.find((item) => item.id === med.id);
        if (itemSold) {
          return { ...med, quantity: Math.max(0, med.quantity - itemSold.qty) };
        }
        return med;
      })
    );
  };

  // 'value' is the object containing everything we want to share globally
  return (
    <AppContext.Provider value={{ medicines, setMedicines, bills, addBill, currentUser, login, logout }}>
      {children}
    </AppContext.Provider>
  );
}