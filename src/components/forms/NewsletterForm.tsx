'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      toast.error('Please enter a valid email.');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      toast.success('Subscribed! Check your inbox for your 10% off code.');
      setEmail('');
      setSubmitting(false);
    }, 800);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        aria-label="Email address"
        className="flex-1 rounded-full border-0 px-5 py-3 text-sm text-neutral-dark focus-ring"
      />
      <Button type="submit" variant="danger" disabled={submitting}>
        {submitting ? 'Subscribing…' : 'Subscribe & Save 10%'}
      </Button>
    </form>
  );
}
