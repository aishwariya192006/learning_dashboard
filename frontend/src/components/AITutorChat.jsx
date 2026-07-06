import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Bot, User, Loader2, ChevronDown, ChevronUp, Sparkles, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const AITutorChat = ({ moduleTitle, courseCategory, onFirstMessage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: `👋 Hi! I'm your AI tutor for **${moduleTitle}**.\n\nAsk me anything about this module — concepts, code questions, or real-world applications. I'm here to help you level up! 🚀`
    }
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [firstSent, setFirstSent] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  const sendMessage = async (e) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || isStreaming) return;

    const userMsg = { id: Date.now().toString(), role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsStreaming(true);

    // First message milestone
    if (!firstSent) {
      setFirstSent(true);
      if (onFirstMessage) onFirstMessage();
    }

    // Build history for context (exclude welcome message)
    const history = messages
      .filter(m => m.id !== 'welcome')
      .map(m => ({ role: m.role, content: m.content }));

    const assistantId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: assistantId, role: 'assistant', content: '' }]);
    try {
      const token = localStorage.getItem('token');
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      const response = await fetch('http://localhost:5000/api/lessons/tutor', {
        method: 'POST',
        headers,
        body: JSON.stringify({ moduleTitle, courseCategory, message: text, history })
      });
      if (!response.ok) {
        let errMsg = `Tutor request failed (status ${response.status})`;
        try { const errData = await response.json(); if (errData?.message) errMsg = `Tutor error: ${errData.message}`; } catch (_) {}
        throw new Error(errMsg);
      }
      const data = await response.json();
      setMessages(prev => prev.map(m => (m.id === assistantId ? { ...m, content: data.content } : m)));
    } catch (err) {
      console.error('AI Tutor error:', err);
      setMessages(prev => prev.map(m => (m.id === assistantId ? { ...m, content: err.message || 'Sorry, I encountered an error. Please try again.' } : m)));
    } finally {
      setIsStreaming(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="w-full rounded-2xl bg-slate-950/80 border border-white/10 backdrop-blur-md overflow-hidden">

      {/* Toggle header */}
      <button
        onClick={() => setIsOpen(o => !o)}
        className="w-full px-6 py-3.5 bg-white/5 hover:bg-white/8 border-b border-white/10 flex items-center justify-between transition-colors"
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center">
            <MessageSquare size={14} className="text-emerald-400" />
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-emerald-300">
            AI Tutor Chat
          </span>
          <span className="flex items-center gap-1 text-[10px] text-emerald-400/70 font-bold">
            <Sparkles size={10} className="animate-pulse" />
            Ask questions → Earn 100% XP
          </span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={16} className="text-slate-400" />
        </motion.div>
      </button>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            {/* Messages area */}
            <div className="h-72 overflow-y-auto p-4 space-y-4 bg-[#080c16]">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {/* Avatar */}
                  <div className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center border ${
                    msg.role === 'user'
                      ? 'bg-indigo-500/20 border-indigo-400/30 text-indigo-300'
                      : 'bg-emerald-500/20 border-emerald-400/30 text-emerald-300'
                  }`}>
                    {msg.role === 'user' ? <User size={13} /> : <Bot size={13} />}
                  </div>

                  {/* Bubble */}
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-indigo-600/40 border border-indigo-500/30 text-slate-100 rounded-tr-sm'
                      : 'bg-white/5 border border-white/10 text-slate-200 rounded-tl-sm'
                  }`}>
                    {msg.content ? (
                      <div className="prose prose-invert prose-sm max-w-none prose-p:my-1 prose-code:text-cyan-300 prose-code:bg-white/10 prose-code:px-1 prose-code:rounded">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <Loader2 size={12} className="animate-spin" />
                        <span className="text-xs">Thinking...</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing indicator while streaming */}
              {isStreaming && messages[messages.length - 1]?.content === '' && (
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                    <Bot size={13} />
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
                    {[0, 0.2, 0.4].map((delay, i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                        animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity, delay }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input area */}
            <form
              onSubmit={sendMessage}
              className="px-4 py-3 bg-slate-950 border-t border-white/10 flex items-end gap-2"
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Ask about ${moduleTitle}...`}
                rows={1}
                disabled={isStreaming}
                className="flex-1 resize-none bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/40 focus:border-emerald-500/30 disabled:opacity-50 transition-all max-h-32 overflow-y-auto"
                style={{ fieldSizing: 'content' }}
              />
              <button
                type="submit"
                disabled={!input.trim() || isStreaming}
                className="p-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white rounded-xl transition-all shadow-lg shadow-emerald-500/20 shrink-0"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AITutorChat;
