import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Tone = 'primary' | 'accent' | 'gold' | 'danger' | 'neutral';

const tones: Record<Tone, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent-light text-accent',
  gold: 'bg-gold/15 text-gold',
  danger: 'bg-danger/10 text-danger',
  neutral: 'bg-neutral-light text-neutral-mid',
};

export function Badge({
  children,
  tone = 'accent',
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold font-sans',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
