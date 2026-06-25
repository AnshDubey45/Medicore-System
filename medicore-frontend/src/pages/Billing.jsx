import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { ShoppingCart, Plus, Trash2, CheckCircle } from 'lucide-react';
import axios from 'axios'; // 1. ADD AXIOS IMPORT

export default function Billing() {
  const { medicines, setMedicines, addBill } = useContext(AppContext);
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [selectedMedId, setSelectedMedId] = useState('');
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!selectedMedId) return;

    const med = medicines.find(m => m.id === parseInt(selectedMedId));
    if (!med || med.quantity < quantity) {
      alert("Insufficient stock available!");
      return;
    }

    const existingItem = cart.find(item => item.id === med.id);
    if (existingItem) {
      setCart(cart.map(item => item.id === med.id ? { ...item, qty: item.qty + parseInt(quantity) } : item));
    } else {
      setCart([...cart, { id: med.id, name: med.name, price: med.price, qty: parseInt(quantity) }]);
    }
    setQuantity(1);
  };

  const calculateTotal = () => cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  // 2. UPDATE THIS FUNCTION TO BE ASYNC AND CALL AXIOS
  // ... (Keep your cart states and handleAddToCart exactly the same) ...

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    const newInvoice = {
      id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      customer: customerName.trim() || 'Walk-in Customer',
      itemsCount: cart.reduce((sum, item) => sum + item.qty, 0),
      total: calculateTotal(),
      status: 'Paid',
      items:cart
    };

    try {
      // 1. Send the official record to MySQL
      const response = await axios.post('http://localhost:8081/api/bills', newInvoice);
      
      // 2. Add the new bill to the Dashboard analytics
      addBill({ ...response.data, items: cart });
      
      // 3. Instantly update the React medicines state so the Dashboard changes!
      const updatedMedicines = medicines.map(med => {
        const purchasedItem = cart.find(item => item.id === med.id);
        if (purchasedItem) {
          return {
            ...med,
            quantity: med.quantity - purchasedItem.qty, // Deduct stock
            sold: (med.sold || 0) + purchasedItem.qty     // Increase sold count
          };
        }
        return med;
      });
      setMedicines(updatedMedicines); 
      
      // 4. Clear the cart
      setCart([]);
      setCustomerName('');
      alert("Transaction successful! Invoice saved permanently to Medicore Database.");
      
    } catch (error) {
      console.error("Error saving invoice:", error);
      alert("Failed to save transaction. Check if Spring Boot is running!");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm min-h-[80vh]">
      {/* POS Input Panel */}
      <div className="lg:col-span-1 border-r border-gray-100 pr-0 lg:pr-6 space-y-6">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Billing Counter</h2>
          <p className="text-gray-500 text-sm">Add items to issue a customer receipt.</p>
        </div>

        <form onSubmit={handleAddToCart} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700">Customer Name</label>
            <input type="text" value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Walk-in Customer" className="mt-1 block w-full p-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700">Select Medicine</label>
            <select value={selectedMedId} onChange={e => setSelectedMedId(e.target.value)} className="mt-1 block w-full p-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-500 bg-white">
              <option value="">-- Choose Item --</option>
              {medicines.map(m => (
                <option key={m.id} value={m.id} disabled={m.quantity <= 0}>
                  {m.name} (Stock: {m.quantity} | ₹{m.price})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700">Quantity</label>
            <input type="number" min="1" value={quantity} onChange={e => setQuantity(e.target.value)} className="mt-1 block w-full p-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
          </div>

          <button type="submit" className="w-full flex justify-center items-center py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-md shadow-blue-100 transition-colors">
            <Plus className="w-5 h-5 mr-2" /> Add to Cart
          </button>
        </form>
      </div>

      {/* Cart Summary Panel */}
      <div className="lg:col-span-2 flex flex-col h-full justify-between pl-0 lg:pl-2">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-100">
                <th className="p-3 font-bold">Medicine</th>
                <th className="p-3 font-bold">Rate</th>
                <th className="p-3 font-bold">Qty</th>
                <th className="p-3 font-bold">Subtotal</th>
                <th className="p-3 font-bold">Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id} className="border-b border-gray-50 text-sm">
                  <td className="p-3 font-medium text-gray-800">{item.name}</td>
                  <td className="p-3 text-gray-600">₹{item.price.toFixed(2)}</td>
                  <td className="p-3 font-bold text-gray-700">{item.qty}</td>
                  <td className="p-3 font-bold text-gray-900">₹{(item.price * item.qty).toFixed(2)}</td>
                  <td className="p-3">
                    <button onClick={() => setCart(cart.filter(i => i.id !== item.id))} className="text-red-500 hover:text-red-700 p-1 rounded-lg hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
              {cart.length === 0 && (
                <tr><td colSpan="5" className="text-center p-8 text-gray-400 font-medium font-sans">Your operational cart is empty.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6 border-t border-gray-100 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/50 p-4 rounded-xl">
          <div className="text-center sm:text-left">
            <p className="text-sm text-gray-500 font-medium">Grand Total Payable</p>
            <p className="text-3xl font-extrabold text-blue-950">₹{calculateTotal().toFixed(2)}</p>
          </div>
          <button onClick={handleCheckout} disabled={cart.length === 0} className={`w-full sm:w-auto flex items-center justify-center px-6 py-3 rounded-lg font-bold shadow-md transition-all ${cart.length > 0 ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-100 cursor-pointer' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
            <CheckCircle className="w-5 h-5 mr-2" /> Complete Order
          </button>
        </div>
      </div>
    </div>
  );
}