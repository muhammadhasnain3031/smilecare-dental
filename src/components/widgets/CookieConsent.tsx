'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-3xl rounded-2xl border border-neutral-light bg-white/95 p-4 shadow-2xl backdrop-blur sm:flex sm:items-center sm:justify-between sm:gap-4">
      <p className="text-sm text-neutral-mid">
        We use cookies to improve your experience. See our{' '}
        <Link href="/privacy" className="font-semibold text-primary underline">Privacy Policy</Link>.
      </p>
      <div className="mt-3 flex gap-2 sm:mt-0 sm:shrink-0">
        <Button variant="ghost" size="sm" onClick={() => setShow(false)}>Decline</Button>
        <Button size="sm" onClick={() => setShow(false)}>Accept</Button>
      </div>
    </div>
  );
}
