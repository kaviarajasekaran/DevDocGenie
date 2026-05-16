import React, { useState } from 'react';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [rawSchema, setRawSchema] = useState("");

  const handleUpload = async () => {
    if (!rawSchema.trim()) {
      alert("Please paste your SQL schema first!");
      return;
    }
    try {
      await fetch('http://127.0.0.1:8000/api/devdoc/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ raw_sql: rawSchema })
      });
      alert("Database layout uploaded, split, and indexed into Python Matrix successfully!");
    } catch (err) {
      alert("Error connection to Python Backend!");
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { sender: 'user', text: input }]);
    const currentInput = input;
    setInput("");

    try {
      // Change from localhost to 127.0.0.1 numerical IP line
      const response = await fetch(`http://127.0.0.1:8000/api/devdoc/chat?prompt=${encodeURIComponent(currentInput)}`);
      const answerText = await response.text();
      setMessages(prev => [...prev, { sender: 'genie', text: answerText }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'genie', text: "Error fetching response from server." }]);
    }
  };

  return (
    <div style={{ padding: '30px', backgroundColor: '#0f172a', color: '#fff', minHeight: '100vh', fontFamily: 'monospace' }}>
      <h2 style={{ color: '#22d3ee' }}>DevDoc-Genie: Python Engine Core ⚡</h2>
      <p style={{ color: '#94a3b8' }}>Ingest database structure logic to chat with your schema model natively.</p>

      {/* Ingestion Panel Input */}
      <div style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <textarea 
          style={{ width: '100%', padding: '12px', backgroundColor: '#1e293b', border: '1px solid #475569', color: '#fff', borderRadius: '6px' }}
          placeholder="Paste code layout or 01_schema.sql components directly inside this workspace area..."
          value={rawSchema}
          onChange={(e) => setRawSchema(e.target.value)}
          rows={6}
        />
        <button onClick={handleUpload} style={{ width: 'fit-content', padding: '10px 20px', backgroundColor: '#06b6d4', color: '#0f172a', fontWeight: 'bold', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
          Vectorize System Schema Structures
        </button>
      </div>

      {/* Interactive Chat Log Console Container */}
      <div style={{ height: '320px', overflowY: 'auto', backgroundColor: '#020617', padding: '15px', border: '1px solid #1e293b', display: 'flex', flexDirection: 'column', gap: '15px', borderRadius: '6px' }}>
        {messages.length === 0 && <p style={{ color: '#475569', textAlign: 'center', marginTop: '130px' }}>Chat console empty. Initialize indexing above.</p>}
        {messages.map((msg, i) => (
          <div key={i} style={{ padding: '10px 14px', borderRadius: '8px', maxWidth: '70%', alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', backgroundColor: msg.sender === 'user' ? '#164e63' : '#334155' }}>
            <strong>{msg.sender === 'user' ? 'You' : 'Genie'}:</strong>
            <p style={{ margin: '5px 0 0 0', whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>{msg.text}</p>
          </div>
        ))}
      </div>

      {/* Message Query Control Input Bar */}
      <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          style={{ flex: 1, padding: '12px', backgroundColor: '#1e293b', border: '1px solid #475569', color: '#fff', borderRadius: '6px' }}
          placeholder="Ask Genie structural architecture data queries (e.g., 'Show me any linking columns across tables')"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
        />
        <button onClick={handleSendMessage} style={{ padding: '0 25px', backgroundColor: '#10b981', color: '#0f172a', fontWeight: 'bold', border: 'none', cursor: 'pointer', borderRadius: '6px' }}>
          Execute
        </button>
      </div>
    </div>
  );
}