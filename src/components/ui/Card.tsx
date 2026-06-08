import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-neutral-light bg-white p-6 shadow-sm transition-all duration-300',
        hover && 'hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-primary/5',
        className
      )}
    >
      {children}
    </div>
  );
}
