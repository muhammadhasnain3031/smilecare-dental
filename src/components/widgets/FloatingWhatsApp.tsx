'use client';

import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { WHATSAPP_LINK } from '@/lib/utils';

export function FloatingWhatsApp() {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-5 z-40 flex items-center gap-2"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {hover && (
        <span className="hidden whitespace-nowrap rounded-lg bg-neutral-dark px-3 py-2 text-xs font-semibold text-white shadow-lg sm:block">
          Chat with us!
        </span>
      )}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-success text-white shadow-xl transition-transform hover:scale-105">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-40" />
        <MessageCircle size={28} className="relative" />
      </span>
    </a>
  );
}
