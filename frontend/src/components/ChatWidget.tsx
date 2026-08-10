'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, User } from 'lucide-react';
import { sendChatMessage } from '../lib/api';
import { ChatMessage } from '../types/portfolio';
import { FormattedMarkdown } from './FormattedMarkdown';

const SUGGESTIONS = [
  "What AI projects has Ayush built?",
  "What technologies does Ayush know?",
  "Does Ayush build RAG applications?",
  "Tell me about the Tender Eligibility Checker.",
  "What kind of AI services does Ayush provide?",
  "How can I contact Ayush?"
];

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! I'm Ayush's AI Portfolio Assistant. Ask me anything about his skills, experience, projects (like **Meeting Assistant Meeto**, **Tender Chat**, or **Eligibility Checker**), or contact info!",
      timestamp: 'Just now'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputValue.trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsLoading(true);

    try {
      const response = await sendChatMessage(query);
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: response.answer,
        sources: response.sources,
        timestamp: 'Just now'
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: "AI Assistant is temporarily unavailable. Please try again later.",
        timestamp: 'Just now',
        isError: true
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleChat = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        type="button"
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-[999999] flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-2xl shadow-cyan-500/50 border border-cyan-400/40 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer pointer-events-auto"
        style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 999999 }}
        aria-label="Toggle AI Assistant"
      >
        <div className="w-7 h-7 rounded-full bg-cyan-400/20 flex items-center justify-center backdrop-blur-sm pointer-events-none">
          <Bot className="w-4 h-4 text-cyan-300 pointer-events-none" />
        </div>
        <span className="text-sm font-bold tracking-wide text-white pointer-events-none">🤖 Ask Ayush AI</span>
      </button>

      {/* Chat Window Modal / Drawer */}
      <div
        className={`fixed bottom-24 right-4 sm:right-6 w-[92vw] sm:w-[420px] h-[550px] max-h-[80vh] z-[999999] rounded-2xl bg-slate-900 border border-cyan-500/40 shadow-2xl flex-col overflow-hidden text-slate-100 transition-all ${
          isOpen ? 'flex' : 'hidden'
        }`}
        style={{ position: 'fixed', bottom: '96px', right: '24px', zIndex: 999999 }}
      >
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                Ayush Portfolio AI
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </h3>
              <p className="text-[11px] text-slate-400">RAG Knowledge Chatbot</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs font-sans">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 text-cyan-400">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[84%] p-3.5 rounded-2xl space-y-1.5 ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-none shadow-md'
                    : msg.isError
                    ? 'bg-red-950/80 border border-red-800/80 text-red-200 rounded-bl-none'
                    : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none'
                }`}
              >
                <FormattedMarkdown content={msg.text} />

                {msg.sources && msg.sources.length > 0 && (
                  <div className="pt-1.5 text-[10px] text-slate-400 border-t border-slate-800/80 flex items-center gap-1 font-mono">
                    <span>Source: {msg.sources.join(', ')}</span>
                  </div>
                )}

                <div
                  className={`text-[9px] ${
                    msg.sender === 'user' ? 'text-cyan-200' : 'text-slate-500'
                  } text-right`}
                >
                  {msg.timestamp}
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0 text-white">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-2.5 justify-start">
              <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 text-cyan-400">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-400 rounded-bl-none flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce [animation-delay:0.4s]" />
                <span className="text-[11px]">Searching knowledge base...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions Chips */}
        <div className="px-3 py-2 bg-slate-950/90 border-t border-slate-800/80 overflow-x-auto flex gap-1.5 scrollbar-none">
          {SUGGESTIONS.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(s)}
              disabled={isLoading}
              className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-slate-800 whitespace-nowrap transition-colors cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input Box */}
        <div className="p-3 bg-slate-950 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about Ayush's projects or skills..."
              disabled={isLoading}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 transition-transform cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
