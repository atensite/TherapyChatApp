import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, AlertTriangle } from 'lucide-react';
import { Message } from '../types';
import { geminiService } from '../services/geminiService';
import { CRISIS_KEYWORDS, TRANSLATIONS } from '../constants';

interface ChatInterfaceProps {
  language: 'en' | 'fa';
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ language }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [crisisDetected, setCrisisDetected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language];
  const isRTL = language === 'fa';

  useEffect(() => {
    // Load initial greeting if empty
    if (messages.length === 0) {
        setMessages([{
            id: 'init',
            role: 'model',
            content: language === 'en' ? 'Hello, I am Serenity. How are you feeling today?' : 'سلام، من سرنیتی هستم. امروز چه احساسی دارید؟',
            timestamp: Date.now()
        }]);
    }
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const checkForCrisis = (text: string) => {
    const lowerText = text.toLowerCase();
    const isCrisis = CRISIS_KEYWORDS.some(keyword => lowerText.includes(keyword));
    if (isCrisis) setCrisisDetected(true);
    return isCrisis;
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input;
    setInput('');
    setCrisisDetected(false);

    // Crisis Check
    if (checkForCrisis(userText)) {
      // UI warning triggers, but message still sends to allow AI to handle it
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userText,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, newMessage]);
    setIsLoading(true);

    try {
      let aiResponseText = '';
      
      // Optimistic update for streaming
      const tempId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, {
        id: tempId,
        role: 'model',
        content: '',
        timestamp: Date.now()
      }]);

      await geminiService.sendMessageStream(userText, (chunk) => {
        aiResponseText += chunk;
        setMessages(prev => prev.map(m => 
          m.id === tempId ? { ...m, content: aiResponseText } : m
        ));
      });

      // Post-process sentiment
      geminiService.analyzeSentiment(userText).then(sentiment => {
         console.log("Analyzed Sentiment:", sentiment);
      });

    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        content: language === 'en' ? "I'm having trouble connecting right now. Please try again." : "در حال حاضر در برقراری ارتباط مشکل دارم. لطفا دوباره تلاش کنید.",
        timestamp: Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 bg-white flex justify-between items-center">
        <h2 className="text-lg font-semibold text-slate-700">
          {t.chat}
        </h2>
        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-xs rounded-full font-medium">
          {isLoading ? (isRTL ? 'در حال نوشتن...' : 'Typing...') : (isRTL ? 'آنلاین' : 'Online')}
        </span>
      </div>

      {/* Crisis Warning */}
      {crisisDetected && (
        <div className="bg-red-50 p-4 border-s-4 border-red-500 flex items-start gap-3 animate-pulse">
            <AlertTriangle className="text-red-600 shrink-0" />
            <div className="text-sm text-red-800">
                {t.crisisWarning}
            </div>
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] md:max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap
              ${
                msg.role === 'user'
                  ? 'bg-primary-600 text-white rounded-te-none' // rounded-tr-none in LTR, rounded-tl-none in RTL
                  : 'bg-white text-slate-700 border border-slate-200 rounded-ts-none'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="relative flex items-center gap-2">
            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder={t.placeholder}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-400 resize-none h-14 scrollbar-hide"
            />
            <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className={`h-12 w-12 flex items-center justify-center rounded-xl transition-all shrink-0
                    ${input.trim() 
                        ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-200' 
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'}
                `}
            >
                {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} className="rtl:rotate-180" />}
            </button>
        </div>
      </div>
    </div>
  );
};