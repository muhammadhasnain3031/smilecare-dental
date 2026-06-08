'use client';

import { Toaster } from 'react-hot-toast';

export function Toast() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        style: {
          borderRadius: '12px',
          background: '#0D1B2A',
          color: '#fff',
          fontFamily: 'var(--font-dm-sans)',
          fontSize: '14px',
        },
        success: { iconTheme: { primary: '#00C6AE', secondary: '#fff' } },
        error: { iconTheme: { primary: '#E53E3E', secondary: '#fff' } },
      }}
    />
  );
}
