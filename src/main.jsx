import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Request failed');

      setMessages([
        ...updatedMessages,
        { role: 'assistant', content: data.reply }
      ]);
    } catch (error) {
      setMessages([
        ...updatedMessages,
        { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <h2>My AI</h2>
      <p>Your personal AI assistant</p>

      <div className="chat">
        {messages.map((m, i) => (
          <div key={i}>
            <b>{m.role === 'user' ? 'You' : 'My AI'}:</b> {m.content}
          </div>
        ))}
        {loading && <p>My AI is thinking...</p>}
      </div>

      <div className="input">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask me anything..."
        />
        <button onClick={sendMessage} disabled={loading}>Send</button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
