import { useState } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import axios from 'axios';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/chat', {
        message: input
      });
      
      const assistantMessage: Message = { 
        role: 'assistant', 
        content: response.data.answer 
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error connecting to Backend:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white font-sans">
      {/* Header */}
      <header className="p-4 border-b border-slate-700 bg-slate-800 text-center">
        <h1 className="text-xl font-bold flex justify-center items-center gap-2">
          <Bot className="text-blue-400" /> Daniel's AI Assistant
        </h1>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-lg flex gap-3 ${
              msg.role === 'user' ? 'bg-blue-600' : 'bg-slate-800 border border-slate-700'
            }`}>
              {msg.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
              <p className="text-sm">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 p-3 rounded-lg flex gap-2 items-center italic text-slate-400">
              <Loader2 className="animate-spin" size={16} /> Llama 3 está procesando...
            </div>
          </div>
        )}
      </main>

      {/* Input Area */}
      <footer className="p-4 bg-slate-800 border-t border-slate-700">
        <div className="flex gap-2 max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Pregunta algo sobre el proyecto..."
            className="flex-1 bg-slate-900 border border-slate-700 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 p-2 rounded-md transition-colors disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;