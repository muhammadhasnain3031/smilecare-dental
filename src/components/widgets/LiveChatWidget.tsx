'use client';

import { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

export function LiveChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: 'bot' | 'user'; text: string }[]>([
    { from: 'bot', text: 'Hi! 👋 How can we help you smile today?' },
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [
      ...m,
      { from: 'user', text: input },
      { from: 'bot', text: 'Thanks! Our team will respond shortly. For urgent help, please call us.' },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-44 right-5 z-40">
      {open && (
        <div className="mb-3 flex h-96 w-80 flex-col overflow-hidden rounded-2xl border border-neutral-light bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-white">
            <span className="font-semibold">SmileCare Support</span>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><X size={18} /></button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto p-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                  m.from === 'bot' ? 'bg-neutral-light text-neutral-dark' : 'ml-auto bg-primary text-white'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-neutral-light p-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Type a message…"
              className="flex-1 rounded-full border border-neutral-light px-3 py-2 text-sm focus-ring"
            />
            <button onClick={send} aria-label="Send" className="rounded-full bg-primary p-2 text-white">
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open live chat"
        className="ml-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-dark"
      >
        <MessageSquare size={22} />
      </button>
    </div>
  );
}
