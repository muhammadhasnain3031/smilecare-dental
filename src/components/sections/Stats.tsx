'use client';

import { useCounterAnimation } from '@/hooks/useCounterAnimation';

const stats = [
  { value: 50000, suffix: '+', label: 'Happy Patients', icon: '😊' },
  { value: 17, suffix: '', label: 'Specialties', icon: '🦷' },
  { value: 50, suffix: '+', label: 'Expert Dentists', icon: '👨‍⚕️' },
  { value: 15, suffix: '+', label: 'Years Experience', icon: '🏆' },
];

function Stat({ value, suffix, label, icon }: { value: number; suffix: string; label: string; icon: string }) {
  const { ref, count } = useCounterAnimation(value);
  return (
    <div ref={ref} className="relative text-center group">
      <div className="mb-3 text-3xl">{icon}</div>
      <p style={{fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 700, color: 'white', lineHeight: 1}}>
        {count.toLocaleString()}{suffix}
      </p>
      <p className="mt-2 text-sm font-medium" style={{color: 'rgba(255,255,255,0.75)', fontFamily: "'Plus Jakarta Sans', sans-serif"}}>{label}</p>
      {/* Divider (not last) */}
    </div>
  );
}

export function Stats() {
  return (
    <section className="relative overflow-hidden py-16" style={{background: 'linear-gradient(135deg, #0057A8 0%, #003d7a 50%, #00B8A9 100%)'}}>
      {/* Decorative */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 h-40 w-40 rounded-full opacity-10" style={{background: 'white'}} />
        <div className="absolute bottom-0 right-1/4 h-32 w-32 rounded-full opacity-10" style={{background: 'white'}} />
      </div>
      <div className="container-x relative z-10">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className="relative">
              <Stat {...s} />
              {i < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-16 w-px opacity-20" style={{background: 'white'}} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
