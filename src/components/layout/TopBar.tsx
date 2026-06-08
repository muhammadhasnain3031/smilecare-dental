'use client';

import { Phone, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { useState } from 'react';
import { SITE } from '@/lib/seo';

export function TopBar() {
  const [lang, setLang] = useState<'EN' | 'UR'>('EN');

  return (
    <div className="hidden bg-neutral-dark text-white md:block">
      <div className="container-x flex h-10 items-center justify-between text-xs">
        <div className="flex items-center gap-6">
          <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 hover:text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-danger" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-danger" />
            </span>
            <Phone size={13} />
            <span>Emergency: {SITE.phone}</span>
          </a>
          <span className="flex items-center gap-2 text-white/70">
            <Clock size={13} />
            Mon–Sat: 9:00 AM – 7:00 PM
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 rounded-full border border-white/20 p-0.5 font-mono">
            <button
              onClick={() => setLang('EN')}
              className={`rounded-full px-2 py-0.5 ${lang === 'EN' ? 'bg-accent text-white' : 'text-white/60'}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('UR')}
              className={`rounded-full px-2 py-0.5 ${lang === 'UR' ? 'bg-accent text-white' : 'text-white/60'}`}
            >
              اردو
            </button>
          </div>
          <div className="flex items-center gap-3 text-white/70">
            <a href="#" aria-label="Facebook" className="hover:text-accent"><Facebook size={15} /></a>
            <a href="#" aria-label="Instagram" className="hover:text-accent"><Instagram size={15} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-accent"><Twitter size={15} /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
