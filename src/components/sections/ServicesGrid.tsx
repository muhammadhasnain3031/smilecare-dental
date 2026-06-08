'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services, serviceCategories } from '@/data/services';
import { ServiceIcon } from '@/components/ui/DentalIcons';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

export function ServicesGrid() {
  const [active, setActive] = useState<string>('All');
  const filtered = active === 'All' ? services : services.filter((s) => s.category === active);

  return (
    <div className="container-x py-16">
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {serviceCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              'rounded-full px-5 py-2 text-sm font-semibold transition-all',
              active === cat ? 'bg-primary text-white' : 'bg-neutral-light text-neutral-mid hover:bg-accent-light'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="group rounded-2xl border border-neutral-light bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-light text-accent transition-colors group-hover:bg-primary group-hover:text-white">
                <ServiceIcon name={s.icon} width={26} height={26} />
              </span>
              <Badge tone="neutral">{s.category}</Badge>
            </div>
            <h3 className="mt-5 text-lg font-bold text-neutral-dark">{s.name}</h3>
            <p className="mt-2 line-clamp-2 text-sm text-neutral-mid">{s.shortDesc}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Learn more <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
