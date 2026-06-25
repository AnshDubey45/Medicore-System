// File: src/pages/Inventory.jsx
import React, { useContext, useState } from 'react'; 
import { AppContext } from '../context/AppContext.jsx';
import { Trash2, Plus } from 'lucide-react'; 
import AddMedicineModal from '../components/AddMedicineModal.jsx'; 

export default function Inventory() {
  const { medicines, setMedicines } = useContext(AppContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = async (id) => {
    try{
        await axios.delete(`http://localhost:8081/api/medicines/${id}`);
        setMedicines(medicines.filter(m => m.id !== id));
    }catch (error) {
        console.error("Error deleting medicine:", error);
        alert("Failed to delete the medicine. Please try again.");
    }
  };

  return (
    <div className="p-8 w-full relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Inventory Management</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Add Medicine</span>
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
           <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Expiry</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Stock</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Price</th>
              <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {medicines.map((med) => (
              <tr key={med.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-bold text-gray-800">{med.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{med.expiry}</td>
                <td className="px-6 py-4 text-sm font-bold text-blue-600">{med.quantity}</td>
                <td className="px-6 py-4 text-sm font-bold text-gray-900">₹{med.price}</td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => handleDelete(med.id)} className="text-red-500 p-1.5 hover:bg-red-50 rounded-md">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Conditional Rendering: Only show modal if isModalOpen is true */}
      {isModalOpen && <AddMedicineModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}