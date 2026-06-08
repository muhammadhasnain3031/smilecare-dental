import Image from 'next/image';
import { Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import { StarRating } from '@/components/ui/StarRating';

export function Testimonials() {
  return (
    <section className="py-24" style={{background: '#f4f7ff'}}>
      <div className="container-x">
        <div className="text-center mb-4">
          <span style={{fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '0.25em', color: '#00B8A9', textTransform: 'uppercase'}}>Patient Stories</span>
        </div>
        <h2 className="text-center" style={{fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, color: '#0A0F1E', lineHeight: 1.1}}>
          Loved by Thousands of
          <span style={{color: '#0057A8', fontStyle: 'italic'}}> Smiles</span>
        </h2>
        <p className="text-center mx-auto max-w-xl mt-4 mb-12" style={{color: '#4B5675', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, lineHeight: 1.7}}>
          Hear from the patients who trusted us with their dental health and smile transformation.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((t, i) => (
            <figure
              key={t.id}
              className="relative rounded-2xl p-6 transition-all hover:-translate-y-1"
              style={{
                background: 'white',
                border: '1px solid rgba(0,87,168,0.08)',
                boxShadow: '0 4px 20px rgba(0,87,168,0.06)',
                transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
              }}
            >
              {/* Quote icon with color accent */}
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl" style={{background: i % 3 === 0 ? '#E8F2FF' : i % 3 === 1 ? '#E0F8F6' : '#FFF8E7'}}>
                <Quote size={18} style={{color: i % 3 === 0 ? '#0057A8' : i % 3 === 1 ? '#00B8A9' : '#E8A020'}} />
              </div>

              <StarRating rating={t.rating} size={14} />

              <blockquote className="mt-3 text-sm leading-relaxed" style={{color: '#4B5675', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, fontStyle: 'italic'}}>
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-5 flex items-center gap-3 pt-4" style={{borderTop: '1px solid #EEF2FF'}}>
                <span className="relative h-11 w-11 overflow-hidden rounded-full" style={{border: '2px solid #E8F2FF'}}>
                  <Image src={t.image} alt={t.name} fill className="object-cover" sizes="44px" />
                </span>
                <span>
                  <span className="block text-sm font-semibold" style={{color: '#0A0F1E', fontFamily: "'Plus Jakarta Sans', sans-serif"}}>{t.name}</span>
                  <span className="block text-xs" style={{color: '#00B8A9', fontFamily: "'Space Mono', monospace", letterSpacing: '0.05em'}}>{t.treatment}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
