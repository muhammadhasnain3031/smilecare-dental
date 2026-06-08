'use client';

import { useEffect, useState } from 'react';
import { X, Phone } from 'lucide-react';
import { isAfterHours } from '@/lib/utils';
import { SITE } from '@/lib/seo';

export function EmergencyBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isAfterHours()) setShow(true);
  }, []);

  if (!show) return null;

  return (
    <div className="relative z-30 bg-danger text-white">
      <div className="container-x flex items-center justify-center gap-3 py-2 text-center text-sm font-semibold">
        <span className="animate-pulse">🚨</span>
        <span>Dental Emergency? We are available 24/7.</span>
        <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-1 underline underline-offset-2">
          <Phone size={14} /> Call {SITE.phone}
        </a>
        <button
          onClick={() => setShow(false)}
          aria-label="Dismiss"
          className="absolute right-3 rounded p-1 hover:bg-white/20"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
