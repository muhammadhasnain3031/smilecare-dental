import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function Breadcrumb({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-neutral-mid">
      {items.map((item, i) => (
        <span key={item.name} className="flex items-center gap-1.5">
          {item.href ? (
            <Link href={item.href} className="hover:text-primary transition-colors">
              {item.name}
            </Link>
          ) : (
            <span className="font-semibold text-neutral-dark">{item.name}</span>
          )}
          {i < items.length - 1 && <ChevronRight size={14} className="text-neutral-mid/50" />}
        </span>
      ))}
    </nav>
  );
}
