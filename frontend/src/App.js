import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateForm, updateField } from './store/formSlice';
import axios from 'axios';

function App() {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form);
  
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState([]);

  const handleInputChange = (e) => {
    dispatch(updateField({ field: e.target.name, value: e.target.value }));
  };

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newHistory = [...chatHistory, { role: 'user', text: chatInput }];
    setChatHistory(newHistory);
    setChatInput('');

    try {
      const response = await axios.post('http://localhost:8000/api/chat', {
        message: chatInput,
        current_state: formData
      });

      dispatch(updateForm(response.data.updated_form));
      
      setChatHistory([...newHistory, { role: 'agent', text: response.data.reply }]);
    } catch (error) {
      console.error("Error:", error);
      setChatHistory([...newHistory, { role: 'agent', text: "Error: Could not reach backend." }]);
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 p-6 gap-6" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Left Column: Form */}
      <div className="w-2/3 bg-white p-6 rounded-lg shadow-md overflow-y-auto border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Interaction Details</h2>
        
        <div className="grid grid-cols-2 gap-6 mb-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">HCP Name</label>
            <input name="hcp_name" value={formData.hcp_name} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="Search HCP..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Date</label>
              <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Time</label>
              <input type="time" name="time" value={formData.time} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 outline-none" />
            </div>
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Topics</label>
          <textarea name="topics" value={formData.topics} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 h-24 outline-none" placeholder="Key points..."></textarea>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Sentiment</label>
          <div className="flex gap-6">
            {['Positive', 'Neutral', 'Negative'].map(sent => (
              <label key={sent} className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="sentiment" value={sent} checked={formData.sentiment === sent} onChange={handleInputChange} className="w-4 h-4 text-blue-600" /> 
                <span className="text-gray-700">{sent}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Outcomes</label>
          <textarea name="outcomes" value={formData.outcomes} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 h-24 outline-none" placeholder="Agreements..."></textarea>
        </div>
      </div>

      {/* Right Column: Chat */}
      <div className="w-1/3 bg-white flex flex-col rounded-lg shadow-md border border-gray-200">
        <div className="p-4 border-b bg-blue-50 text-blue-800 flex items-center gap-2 rounded-t-lg">
          <span className="font-bold">🤖 AI Assistant</span>
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 bg-gray-50">
          <div className="bg-white border border-gray-200 p-3 rounded-lg text-sm text-gray-600 shadow-sm">
            Log interaction details here (e.g., "Met Dr. Smith, discussed Product X, positive").
          </div>
          {chatHistory.map((msg, idx) => (
            <div key={idx} className={`p-3 rounded-lg text-sm max-w-[85%] shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white self-end rounded-br-none' : 'bg-white border border-gray-200 text-gray-800 self-start rounded-bl-none'}`}>
              {msg.text}
            </div>
          ))}
        </div>

        <form onSubmit={handleChatSubmit} className="p-3 border-t bg-white rounded-b-lg flex gap-2">
          <input 
            type="text" 
            value={chatInput} 
            onChange={(e) => setChatInput(e.target.value)} 
            className="flex-1 border border-gray-300 rounded-md p-2 text-sm outline-none" 
            placeholder="Describe interaction..."
          />
          <button type="submit" className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-bold shadow-sm">Log</button>
        </form>
      </div>
    </div>
  );
}

export default App;