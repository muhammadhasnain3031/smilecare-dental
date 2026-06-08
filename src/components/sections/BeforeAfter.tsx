'use client';

import Image from 'next/image';
import { useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const cases = [
  {
    id: 1,
    label: 'Teeth Whitening',
    beforeSrc: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=500&fit=crop&sat=-80&bri=-20',
    afterSrc: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=500&fit=crop',
    beforeLabel: 'Stained & Yellow',
    afterLabel: 'Brilliantly White',
    duration: '2 Sessions',
    desc: 'Professional whitening treatment for dramatically brighter teeth'
  },
  {
    id: 2,
    label: 'Dental Implants',
    beforeSrc: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=500&fit=crop&sat=-60',
    afterSrc: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=500&fit=crop',
    beforeLabel: 'Missing Teeth',
    afterLabel: 'Natural-Looking Implants',
    duration: '3 Months',
    desc: 'Full arch restoration with titanium implants for permanent results'
  },
  {
    id: 3,
    label: 'Smile Makeover',
    beforeSrc: 'https://images.unsplash.com/photo-1537396880726-ab7e40aa3b39?w=800&h=500&fit=crop&sat=-50',
    afterSrc: 'https://images.unsplash.com/photo-1537396880726-ab7e40aa3b39?w=800&h=500&fit=crop',
    beforeLabel: 'Crooked & Chipped',
    afterLabel: 'Perfect Hollywood Smile',
    duration: '6 Weeks',
    desc: 'Complete smile transformation with veneers and alignment correction'
  },
];

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const [active, setActive] = useState(0);
  const current = cases[active];

  return (
    <section className="py-24" style={{background: 'linear-gradient(180deg, #f9fbff 0%, #ffffff 100%)'}}>
      <div className="container-x">
        <div className="text-center mb-4">
          <span style={{fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '0.25em', color: '#00B8A9', textTransform: 'uppercase'}}>Real Results</span>
        </div>
        <h2 className="text-center" style={{fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, color: '#0A0F1E', marginBottom: '8px'}}>
          Smile Transformations
        </h2>
        <p className="text-center mx-auto max-w-xl mb-12" style={{color: '#4B5675', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, lineHeight: 1.7}}>
          Drag the slider to reveal stunning before-and-after results. Real patients, real transformations — no filters.
        </p>

        {/* Case selector tabs */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {cases.map((c, i) => (
            <button
              key={c.id}
              onClick={() => { setActive(i); setPos(50); }}
              className="rounded-full px-5 py-2.5 text-sm font-semibold transition-all"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                background: active === i ? 'linear-gradient(135deg, #0057A8, #003d7a)' : 'white',
                color: active === i ? 'white' : '#4B5675',
                border: active === i ? 'none' : '1.5px solid #e2e8f0',
                boxShadow: active === i ? '0 8px 25px rgba(0,87,168,0.3)' : '0 2px 8px rgba(0,0,0,0.05)',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Main Slider */}
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden shadow-2xl" style={{borderRadius: '1.5rem', boxShadow: '0 30px 80px rgba(0,87,168,0.15)'}}>
            <div className="relative select-none" style={{aspectRatio: '16/9'}}>
              {/* After image (base) */}
              <Image
                src={current.afterSrc}
                alt={`After: ${current.afterLabel}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
              />

              {/* Color overlay for after */}
              <div className="absolute inset-0" style={{background: 'linear-gradient(to bottom, transparent 60%, rgba(0,87,168,0.4) 100%)'}} />

              {/* Before image (clipped) */}
              <div className="absolute inset-0 overflow-hidden" style={{width: `${pos}%`}}>
                <Image
                  src={current.beforeSrc}
                  alt={`Before: ${current.beforeLabel}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 896px"
                />
                <div className="absolute inset-0" style={{background: 'linear-gradient(to bottom, transparent 60%, rgba(10,15,30,0.5) 100%)'}} />
                {/* Before label */}
                <div className="absolute bottom-4 left-4 rounded-full px-4 py-1.5" style={{background: 'rgba(10,15,30,0.7)', backdropFilter: 'blur(10px)'}}>
                  <p style={{fontFamily: "'Space Mono', monospace", fontSize: '10px', letterSpacing: '0.15em', color: 'white', textTransform: 'uppercase'}}>BEFORE</p>
                  <p style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.8)', fontWeight: 300}}>{current.beforeLabel}</p>
                </div>
              </div>

              {/* After label */}
              <div className="absolute bottom-4 right-4 rounded-full px-4 py-1.5" style={{background: 'rgba(0,87,168,0.8)', backdropFilter: 'blur(10px)'}}>
                <p style={{fontFamily: "'Space Mono', monospace", fontSize: '10px', letterSpacing: '0.15em', color: 'white', textTransform: 'uppercase'}}>AFTER</p>
                <p style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.8)', fontWeight: 300}}>{current.afterLabel}</p>
              </div>

              {/* Divider line */}
              <div className="absolute inset-y-0" style={{left: `${pos}%`, width: '2px', background: 'white', boxShadow: '0 0 12px rgba(255,255,255,0.8)'}}>
                {/* Handle */}
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-2xl" style={{boxShadow: '0 4px 20px rgba(0,87,168,0.3)'}}>
                  <div className="flex items-center gap-1">
                    <ChevronLeft size={14} style={{color: '#0057A8'}} />
                    <ChevronRight size={14} style={{color: '#0057A8'}} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slider input */}
          <div className="mt-6 px-4">
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Before and after slider"
              className="w-full cursor-pointer"
              style={{accentColor: '#0057A8', height: '4px'}}
            />
            <div className="flex justify-between mt-2">
              <span style={{fontFamily: "'Space Mono', monospace", fontSize: '10px', color: '#4B5675', letterSpacing: '0.15em'}}>BEFORE ←</span>
              <span style={{fontFamily: "'Space Mono', monospace", fontSize: '10px', color: '#4B5675', letterSpacing: '0.15em'}}>→ AFTER</span>
            </div>
          </div>

          {/* Case info card */}
          <div className="mt-6 rounded-2xl p-6 flex items-start gap-5" style={{background: 'linear-gradient(135deg, #e8f2ff 0%, #e0f8f6 100%)', border: '1px solid rgba(0,87,168,0.1)'}}>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{background: 'linear-gradient(135deg, #0057A8, #00B8A9)'}}>
              <span style={{fontFamily: "'Cormorant Garamond', serif", fontSize: '1.4rem', fontWeight: 700, color: 'white'}}>{active + 1}</span>
            </div>
            <div>
              <h3 style={{fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', fontWeight: 700, color: '#0A0F1E'}}>{current.label}</h3>
              <p style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: '#4B5675', marginTop: '4px', fontWeight: 300}}>{current.desc}</p>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold" style={{background: 'rgba(0,87,168,0.1)', color: '#0057A8', fontFamily: "'Plus Jakarta Sans', sans-serif"}}>
                ⏱ Treatment Duration: {current.duration}
              </span>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-3 gap-6 max-w-2xl mx-auto text-center">
          {[
            { num: '98%', label: 'Patient Satisfaction' },
            { num: '5K+', label: 'Smile Transformations' },
            { num: '0', label: 'Retouching Used' },
          ].map(({ num, label }) => (
            <div key={label} className="rounded-2xl p-5" style={{background: 'white', boxShadow: '0 4px 20px rgba(0,87,168,0.08)'}}>
              <p style={{fontFamily: "'Cormorant Garamond', serif", fontSize: '2.2rem', fontWeight: 700, color: '#0057A8', lineHeight: 1}}>{num}</p>
              <p style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: '#4B5675', marginTop: '6px'}}>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
