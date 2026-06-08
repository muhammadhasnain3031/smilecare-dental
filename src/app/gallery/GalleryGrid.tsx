'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const categories = ['All', 'Clinic', 'Treatments', 'Team', 'Results'];

const images = Array.from({ length: 12 }, (_, i) => ({
  src: `https://picsum.photos/seed/gallery-${i}/600/600`,
  category: categories[(i % 4) + 1],
  alt: `SmileCare gallery image ${i + 1}`,
}));

export function GalleryGrid() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState<string | null>(null);
  const filtered = active === 'All' ? images : images.filter((img) => img.category === active);

  return (
    <div className="container-x py-16">
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={cn('rounded-full px-5 py-2 text-sm font-semibold transition-all', active === c ? 'bg-primary text-white' : 'bg-neutral-light text-neutral-mid hover:bg-accent-light')}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((img) => (
          <button key={img.src} onClick={() => setLightbox(img.src)} className="group relative aspect-square overflow-hidden rounded-xl focus-ring">
            <Image src={img.src} alt={img.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width: 768px) 50vw, 25vw" />
          </button>
        ))}
      </div>
      {lightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-dark/90 p-6" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
          <div className="relative h-[80vh] w-full max-w-3xl">
            <Image src={lightbox} alt="Enlarged gallery image" fill className="object-contain" sizes="100vw" />
          </div>
        </div>
      )}
    </div>
  );
}
