'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services } from '@/data/services';
import { ServiceIcon } from '@/components/ui/DentalIcons';

const serviceColors = [
  { color: '#0057A8', bg: '#E8F2FF' },
  { color: '#00B8A9', bg: '#E0F8F6' },
  { color: '#E8A020', bg: '#FFF8E7' },
  { color: '#FF6B6B', bg: '#FFF0F0' },
  { color: '#805ad5', bg: '#F3F0FF' },
  { color: '#38a169', bg: '#F0FFF4' },
  { color: '#0057A8', bg: '#E8F2FF' },
  { color: '#00B8A9', bg: '#E0F8F6' },
];

export function ServicesPreview() {
  const featured = services.slice(0, 8);
  return (
    <section className="py-24 bg-white">
      <div className="container-x">
        <div className="text-center mb-4">
          <span style={{fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '0.25em', color: '#00B8A9', textTransform: 'uppercase'}}>Our Specialties</span>
        </div>
        <h2 className="text-center" style={{fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, color: '#0A0F1E', lineHeight: 1.1}}>
          Comprehensive Dental Care,<br />
          <span style={{color: '#0057A8', fontStyle: 'italic'}}>All Under One Roof</span>
        </h2>
        <p className="text-center mx-auto max-w-xl mt-4 mb-12" style={{color: '#4B5675', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, lineHeight: 1.7}}>
          From preventive checkups to advanced surgery — our 17 specialties cover every aspect of your oral health.
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((s, i) => {
            const { color, bg } = serviceColors[i % serviceColors.length];
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="service-card group relative overflow-hidden rounded-2xl p-6"
                style={{
                  background: 'white',
                  border: '1.5px solid #EEF2FF',
                  boxShadow: '0 4px 20px rgba(0,87,168,0.05)',
                  transition: 'all 0.35s cubic-bezier(0.34,1.56,0.64,1)',
                  display: 'block',
                }}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl transition-all group-hover:scale-110" style={{background: bg}}>
                  <ServiceIcon name={s.icon} width={26} height={26} style={{color}} />
                </span>

                <h3 className="mt-5 text-lg" style={{fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#0A0F1E', fontWeight: 600}}>{s.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm" style={{color: '#4B5675', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300}}>{s.shortDesc}</p>

                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold" style={{color}}>
                  Learn more
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>

                <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full opacity-0 transition-opacity group-hover:opacity-10" style={{background: color}} />
              </Link>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/services" className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold transition-all hover:-translate-y-0.5" style={{fontFamily: "'Plus Jakarta Sans', sans-serif", border: '2px solid #0057A8', color: '#0057A8', background: 'transparent', boxShadow: '0 4px 20px rgba(0,87,168,0.1)'}}>
            View All 17 Services
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <style jsx>{`
        .service-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 50px rgba(0,87,168,0.12);
          border-color: rgba(0,87,168,0.25);
        }
      `}</style>
    </section>
  );
}
