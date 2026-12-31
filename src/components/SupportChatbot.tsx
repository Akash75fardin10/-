import React, { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { Language, OrderRecord, Product } from '../types';
import { UITextBundle } from '../data/catalog';

interface SupportChatbotProps {
  lang: Language;
  text: UITextBundle;
  products: Product[];
  orders: OrderRecord[];
}

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  time: string;
}

export const SupportChatbot: React.FC<SupportChatbotProps> = ({
  lang,
  text,
  products,
  orders,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Initial greeting based on language
    const welcomeText =
      lang === 'bn'
        ? 'স্বাগতম! আমি ভোল্টবাজার এআই সহকারী। যেকোনো পণ্যের বিবরণ, দাম, ওয়ারেন্টি অথবা আপনার অর্ডারের অবস্থা জানতে আমাকে মেসেজ করুন।'
        : 'Welcome! I am the VoltBazar AI Assistant. Ask me about any product details, pricing, warranty, or check your order status.';
    setMessages([
      {
        sender: 'bot',
        text: welcomeText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, [lang]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = input.trim();
    if (!query || loading) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = { sender: 'user', text: query, time: timeStr };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          products,
          orders,
          lang,
        }),
      });
      const data = await res.json();
      const botReply: ChatMessage = {
        sender: 'bot',
        text: data.reply || (lang === 'bn' ? 'দুঃখিত, কোনো উত্তর পাওয়া যায়নি।' : 'Sorry, no response received.'),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botReply]);
    } catch {
      const errorReply: ChatMessage = {
        sender: 'bot',
        text:
          lang === 'bn'
            ? 'সার্ভার সংযোগে সমস্যা হয়েছে। দয়া করে একটু পরে আবার চেষ্টা করুন।'
            : 'Connection error. Please try again shortly.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorReply]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickPrompt = (promptText: string) => {
    setInput(promptText);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open support chat"
          className="relative w-14 h-14 rounded-full bg-light-primary text-light-on-primary shadow-xl hover:scale-105 inline-flex items-center justify-center transition-all cursor-pointer group"
        >
          <Bot className="w-7 h-7" strokeWidth={1.8} />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-light-secondary-container border-2 border-white animate-pulse" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[92vw] sm:w-[380px] h-[520px] rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest shadow-2xl flex flex-col overflow-hidden animate-modal-enter">
          {/* Header */}
          <div className="px-4 py-3 bg-light-primary text-light-on-primary flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-light-on-primary/20 inline-flex items-center justify-center">
                <Bot className="w-5 h-5" strokeWidth={2} />
              </span>
              <div className="flex flex-col">
                <span className="font-headline font-semibold text-[15px] leading-tight">
                  {lang === 'bn' ? 'ভোল্টবাজার এআই সহকারী' : 'VoltBazar AI Assistant'}
                </span>
                <span className="font-body text-[11px] text-light-on-primary/80 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                  {lang === 'bn' ? 'অনলাইন · তাৎক্ষণিক উত্তর' : 'Online · Instant Replies'}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="w-8 h-8 rounded-full hover:bg-white/20 inline-flex items-center justify-center text-white cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-light-surface/50">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-[12px] px-3.5 py-2.5 font-body text-[13px] leading-[19px] shadow-sm ${
                    m.sender === 'user'
                      ? 'bg-light-primary text-light-on-primary rounded-br-xs'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface rounded-bl-xs'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.text}</p>
                </div>
                <span className="font-mono text-[10px] text-light-on-surface-variant px-1 mt-0.5">
                  {m.time}
                </span>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 self-start bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2.5 rounded-[12px] rounded-bl-xs">
                <div className="w-2 h-2 rounded-full bg-light-primary animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-light-primary animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-light-primary animate-bounce [animation-delay:0.4s]" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 border-t border-light-outline-variant bg-light-surface-container-lowest flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            <button
              type="button"
              onClick={() =>
                handleQuickPrompt(lang === 'bn' ? 'ম্যাকবুক এয়ার M3 এর দাম ও স্পেসিফিকেশন কী?' : 'MacBook Air M3 price and specs?')
              }
              className="px-2.5 py-1 rounded-full border border-light-outline-variant bg-light-surface font-body text-[11px] text-light-on-surface-variant hover:border-light-primary whitespace-nowrap cursor-pointer"
            >
              💻 MacBook Air M3
            </button>
            <button
              type="button"
              onClick={() =>
                handleQuickPrompt(lang === 'bn' ? 'আমার অর্ডার স্ট্যাটাস চেক করুন (VB-849201)' : 'Check order status VB-849201')
              }
              className="px-2.5 py-1 rounded-full border border-light-outline-variant bg-light-surface font-body text-[11px] text-light-on-surface-variant hover:border-light-primary whitespace-nowrap cursor-pointer"
            >
              📦 Order Status
            </button>
            <button
              type="button"
              onClick={() =>
                handleQuickPrompt(lang === 'bn' ? 'ওয়ারেন্টি পলিসি ও ক্যাশ অন ডেলিভারি নিয়ম কী?' : 'Warranty & COD policy?')
              }
              className="px-2.5 py-1 rounded-full border border-light-outline-variant bg-light-surface font-body text-[11px] text-light-on-surface-variant hover:border-light-primary whitespace-nowrap cursor-pointer"
            >
              🛡️ Warranty & COD
            </button>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSend}
            className="p-3 border-t border-light-outline-variant bg-light-surface-container-lowest flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === 'bn' ? 'আপনার প্রশ্ন এখানে লিখুন...' : 'Type your question here...'}
              className="flex-1 rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-[6px] bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" strokeWidth={2} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
