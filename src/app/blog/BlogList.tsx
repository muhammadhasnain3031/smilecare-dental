'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import { blogPosts, blogCategories } from '@/data/blog-posts';
import { Badge } from '@/components/ui/Badge';
import { formatDate, cn } from '@/lib/utils';

export function BlogList() {
  const [active, setActive] = useState<string>('All');
  const filtered = active === 'All' ? blogPosts : blogPosts.filter((p) => p.category === active);

  return (
    <div className="container-x py-16">
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {blogCategories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={cn('rounded-full px-5 py-2 text-sm font-semibold transition-all', active === c ? 'bg-primary text-white' : 'bg-neutral-light text-neutral-mid hover:bg-accent-light')}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl border border-neutral-light bg-white transition-all hover:-translate-y-1 hover:shadow-xl">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
              <Badge tone="primary" className="absolute left-3 top-3 bg-white/90">{p.category}</Badge>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 text-xs text-neutral-mid">
                <span>{formatDate(p.date)}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {p.readTime} min</span>
              </div>
              <h2 className="mt-2 text-lg font-bold leading-snug text-neutral-dark group-hover:text-primary">{p.title}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-neutral-mid">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
