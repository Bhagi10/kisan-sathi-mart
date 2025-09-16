import React, { useState } from 'react';

const AgriBotChatWidget = () => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: '🌾 Welcome to AgriBot! How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: 'user', text: input };
    setMessages(msgs => [...msgs, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });
      const data = await res.json();
      setMessages(msgs => [...msgs, { sender: 'bot', text: data.reply }]);
    } catch (err) {
      setMessages(msgs => [...msgs, { sender: 'bot', text: '⚠️ Error: Could not get a response.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 1000,
          background: '#4CAF50', color: 'white', borderRadius: '50%', width: 56, height: 56, fontSize: 28, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
        }}
        aria-label="Open AgriBot Chat"
      >💬</button>
      {open && (
        <div style={{
          position: 'fixed', bottom: 90, right: 24, width: 350, maxHeight: 500, background: 'white',
          border: '1px solid #ccc', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.2)', zIndex: 1001, display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ padding: 16, borderBottom: '1px solid #eee', fontWeight: 'bold', background: '#f6f6f6' }}>AgriBot</div>
          <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ textAlign: msg.sender === 'user' ? 'right' : 'left', margin: '8px 0' }}>
                <span style={{
                  display: 'inline-block',
                  background: msg.sender === 'user' ? '#e0ffe0' : '#f0f0f0',
                  borderRadius: 12,
                  padding: '8px 12px',
                  maxWidth: '80%',
                  wordBreak: 'break-word'
                }}>{msg.text}</span>
              </div>
            ))}
            {loading && <div style={{ textAlign: 'left', color: '#888' }}>AgriBot is typing...</div>}
          </div>
          <div style={{ display: 'flex', borderTop: '1px solid #eee', padding: 8 }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              style={{ flex: 1, border: 'none', outline: 'none', padding: 8 }}
              placeholder="Type your question..."
              disabled={loading}
            />
            <button onClick={sendMessage} disabled={loading || !input.trim()} style={{ marginLeft: 8, background: '#4CAF50', color: 'white', border: 'none', borderRadius: 4, padding: '0 16px' }}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgriBotChatWidget; 