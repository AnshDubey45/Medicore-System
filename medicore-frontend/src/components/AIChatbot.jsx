// File: src/components/AIChatbot.jsx
import React, { useState, useRef, useEffect, useContext } from 'react';
import { Bot, X, MessageSquare } from 'lucide-react';
import { AppContext } from '../context/AppContext.jsx';
import axios from 'axios'


export default function AIChatbot() {
  const { medicines, bills } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);
  
  // Chat state
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! I am your Pharmacist AI. Ask me about low stock or today\'s sales.' }
  ]);
  const [input, setInput] = useState('');

  // Dragging State
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hasDragged, setHasDragged] = useState(false); // NEW: Tracks if a drag occurred
  const dragStart = useRef({ x: 0, y: 0, initX: 0, initY: 0 });

  // Set initial position to bottom right on first load
  useEffect(() => {
    setPosition({ x: window.innerWidth - 90, y: window.innerHeight - 90 });
  }, []);

  // --- DRAG LOGIC ---
  const handlePointerDown = (e) => {
    setIsDragging(true);
    setHasDragged(false); // Reset drag status on every new click
    dragStart.current = { x: e.clientX, y: e.clientY, initX: position.x, initY: position.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    
    // If the mouse moves more than 3 pixels, register it as a drag
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      setHasDragged(true);
    }
    
    setPosition({ x: dragStart.current.initX + dx, y: dragStart.current.initY + dy });
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  // --- CHAT LOGIC ---
  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    
    // 1. Immediately show the user's message on the screen
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInput('');

    try {
      // 2. Call the Java Spring Boot Chat Controller
      const response = await axios.post('http://localhost:8081/api/chat', { 
        message: userText 
      });
      
      // 3. Display Gemini's response
      setMessages(prev => [...prev, { sender: 'bot', text: response.data.reply }]);
      
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { sender: 'bot', text: "Sorry, my backend connection to Oracle and Gemini is currently offline." }]);
    }
  };

  // Render the floating circular button if closed
  if (!isOpen) {
    return (
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        // Only open if the user didn't drag the icon
        onClick={() => {
          if (!hasDragged) setIsOpen(true);
        }}
        style={{ position: 'fixed', left: position.x, top: position.y, touchAction: 'none' }}
        className="w-16 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-transform hover:scale-105 z-50"
      >
        <Bot className="w-8 h-8 pointer-events-none" />
      </div>
    );
  }

  // Render the full chat window if open
  return (
    <div 
      style={{ position: 'fixed', left: Math.min(position.x - 260, window.innerWidth - 330), top: Math.min(position.y - 400, window.innerHeight - 470) }}
      className="w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 overflow-hidden h-[460px]"
    >
      {/* Draggable Header */}
      <div 
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{ touchAction: 'none' }}
        className="bg-blue-600 p-4 text-white flex justify-between items-center cursor-move"
      >
        <div className="flex items-center gap-2 pointer-events-none">
          <Bot className="w-5 h-5" />
          <h3 className="font-bold">AI Assistant</h3>
        </div>
        <button 
          onPointerDown={e => e.stopPropagation()} 
          onClick={() => setIsOpen(false)} 
          className="text-blue-200 hover:text-white p-1"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      
      {/* Messages Area */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm font-medium ${
              msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-sm shadow-md' : 'bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-200 flex gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about inventory..." 
          className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
        />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
        <MessageSquare className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}