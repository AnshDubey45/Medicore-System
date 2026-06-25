import React, { useState, useContext } from 'react';
import { X } from 'lucide-react';
import { AppContext } from '../context/AppContext.jsx';
import axios from 'axios'; // IMPORT AXIOS

export default function AddMedicineModal({ onClose }) {
  const { medicines, setMedicines } = useContext(AppContext);
  
  const [formData, setFormData] = useState({
    name: '', manufacturer: '', batch: '', expiry: '', price: '', quantity: ''
  });

  // MAKE THIS FUNCTION ASYNC TO WAIT FOR DATABASE
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    
    // Package the data 
    const newMed = {
      name: formData.name,
      manufacturer: formData.manufacturer,
      batch: formData.batch,
      expiry: formData.expiry,
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity, 10)
    };

    try {
      // 1. SEND DATA TO SPRING BOOT (Which sends it to MYSQL)
      const response = await axios.post('http://localhost:8081/api/medicines', newMed);
      
      // 2. UPDATE REACT WITH THE OFFICIAL DATA FROM MYSQL
      setMedicines([...medicines, response.data]);
      
      alert("Successfully saved to Database!");
      onClose(); 
      
    } catch (error) {
      console.error("Error saving medicine:", error);
      alert("Failed to save to database. Check if Spring Boot is running!");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-blue-50">
          <h3 className="text-xl font-bold text-blue-900">Add New Medicine</h3>
          <button onClick={onClose} className="text-blue-500 hover:text-blue-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <input required type="text" placeholder="Medicine Name"
            value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="border border-gray-300 p-2.5 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
            
          <input required type="text" placeholder="Manufacturer"
            value={formData.manufacturer} onChange={(e) => setFormData({...formData, manufacturer: e.target.value})}
            className="border border-gray-300 p-2.5 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
            
          <input required type="text" placeholder="Batch No"
            value={formData.batch} onChange={(e) => setFormData({...formData, batch: e.target.value})}
            className="border border-gray-300 p-2.5 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
            
          <input required type="date" placeholder="Expiry Date"
            value={formData.expiry} onChange={(e) => setFormData({...formData, expiry: e.target.value})}
            className="border border-gray-300 p-2.5 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
            
          <input required type="number" step="0.01" placeholder="Price (₹)"
            value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})}
            className="border border-gray-300 p-2.5 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
            
          <input required type="number" placeholder="Quantity"
            value={formData.quantity} onChange={(e) => setFormData({...formData, quantity: e.target.value})}
            className="border border-gray-300 p-2.5 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
            
          <div className="md:col-span-2 flex justify-end space-x-3 mt-4 pt-4 border-t border-gray-100">
            <button type="button" onClick={onClose} className="px-5 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg">Cancel</button>
            <button type="submit" className="px-5 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700">Save Medicine</button>
          </div>
        </form>
      </div>
    </div>
  );
}