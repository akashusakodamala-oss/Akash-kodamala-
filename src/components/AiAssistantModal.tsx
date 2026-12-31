import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Sparkles, User, RefreshCw, AlertCircle, Shield, Award } from 'lucide-react';
import { ChatMessage } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ isOpen, onClose, darkMode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: `Hello! I am Akash Kodamala's AI Recruiter Representative powered by Gemini. Ask me anything about Akash's OSCP/PNPT/CEH certifications, hands-on Splunk & penetration testing experience, MS degree from Saint Peter's, or role availability!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const samplePrompts = [
    "Tell me about Akash's OSCP, PNPT, and CEH certifications.",
    "What is his experience with Splunk, Snort, and SIEM tools?",
    "What cloud security experience does he have with Azure and GCP?",
    "Is Akash available for full-time Cybersecurity Analyst roles?"
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const queryText = (textToSend || input).trim();
    if (!queryText || loading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: queryText,
          conversationHistory: messages
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to connect to AI server.');
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.text || "Thank you for asking! Akash is a dedicated cybersecurity professional certified in OSCP, PNPT, and CEH.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'An error occurred while communicating with the AI server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className={`w-full max-w-2xl h-[600px] rounded-2xl border shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 ${
        darkMode ? 'bg-[#141414] border-[#c5a059]/30 text-neutral-100' : 'bg-white border-stone-200 text-stone-900'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-[#0a0a0a] border-b border-[#2a2318] text-neutral-100 font-mono">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#c5a059] to-[#d4b46a] flex items-center justify-center text-black shadow-md">
              <Bot className="w-5 h-5 text-black" />
            </div>
            <div>
              <h3 className="text-sm font-bold flex items-center gap-2">
                <span>Akash's AI Recruiter Representative</span>
                <span className="text-[10px] bg-[#c5a059]/20 text-[#d4b46a] px-2 py-0.5 rounded border border-[#c5a059]/40">
                  Gemini Powered
                </span>
              </h3>
              <p className="text-[11px] text-neutral-400">Ask questions regarding Akash Kodamala's profile</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#2a2318] text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 font-mono text-xs leading-relaxed">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-7 h-7 rounded-lg bg-[#c5a059]/20 border border-[#c5a059]/40 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-[#d4b46a]" />
                </div>
              )}

              <div className={`max-w-[85%] p-3.5 rounded-2xl space-y-1 ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-[#c5a059] to-[#d4b46a] text-black font-semibold rounded-br-none'
                  : darkMode
                  ? 'bg-[#0a0a0a] border border-[#2a2318] text-neutral-200 rounded-bl-none'
                  : 'bg-stone-100 border border-stone-200 text-stone-800 rounded-bl-none'
              }`}>
                <div className="whitespace-pre-wrap">{msg.text}</div>
                <div className="text-[10px] opacity-70 text-right">{msg.timestamp}</div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-[#a8843e] flex items-center justify-center shrink-0 text-white font-bold text-xs">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 items-center text-neutral-400">
              <div className="w-7 h-7 rounded-lg bg-[#c5a059]/20 border border-[#c5a059]/40 flex items-center justify-center">
                <Bot className="w-4 h-4 text-[#d4b46a] animate-spin" />
              </div>
              <div className="p-3 rounded-xl bg-[#0a0a0a] border border-[#2a2318] text-[#d4b46a] font-mono text-xs flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Analyzing Akash's resume & certifications...</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Prompt Chips */}
        <div className="p-3 bg-[#0a0a0a]/80 border-t border-[#2a2318] flex flex-wrap gap-1.5 font-mono text-[11px]">
          <span className="text-neutral-400 font-semibold mr-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#e5c158]" /> Prompts:
          </span>
          {samplePrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              disabled={loading}
              className="px-2.5 py-1 rounded-lg bg-[#141414] hover:bg-[#c5a059]/20 text-[#d4b46a] border border-[#2a2318] hover:border-[#c5a059]/40 text-[10px] transition-colors"
            >
              "{prompt}"
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 bg-[#0a0a0a] border-t border-[#2a2318] flex items-center gap-2 font-mono"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Akash's skills, certifications, or experience..."
            className="flex-1 bg-[#141414] border border-[#2a2318] rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#c5a059]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4b46a] hover:brightness-110 disabled:opacity-50 text-black font-bold flex items-center gap-1 text-xs"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </form>

      </div>
    </div>
  );
};
