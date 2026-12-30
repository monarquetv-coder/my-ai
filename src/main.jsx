import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  function sendMessage() {
    if (!input.trim()) return;

    setMessages([...messages, { role: 'user', text: input }]);
    setInput('');
  }

  return (
    <div className="app">
      <h2>My AI</h2>
      <p>Your personal AI assistant</p>

      <div className="chat">
        {messages.map((m, i) => (
          <div key={i}>
            <b>{m.role === 'user' ? 'You' : 'My AI'}:</b> {m.text}
          </div>
        ))}
      </div>

      <div className="input">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask me anything..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
