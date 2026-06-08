import Image from 'next/image';
import { Phone, Star, ShieldCheck, Clock, ChevronRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SITE } from '@/lib/seo';

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[92vh] flex items-center" style={{background: 'linear-gradient(135deg, #f9fbff 0%, #e8f2ff 40%, #e0f8f6 100%)'}}>
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 h-[600px] w-[600px] rounded-full opacity-20" style={{background: 'radial-gradient(circle, #0057A8 0%, transparent 70%)'}} />
        <div className="absolute bottom-0 -left-20 h-[400px] w-[400px] rounded-full opacity-15" style={{background: 'radial-gradient(circle, #00B8A9 0%, transparent 70%)'}} />
        {/* Tooth SVG background pattern */}
        <svg className="absolute right-0 top-0 h-full w-1/2 opacity-[0.03]" viewBox="0 0 400 800" fill="none">
          <path d="M200 50 C120 50 60 120 60 200 C60 260 80 300 80 360 C80 420 60 460 80 520 C100 580 140 600 200 600 C260 600 300 580 320 520 C340 460 320 420 320 360 C320 300 340 260 340 200 C340 120 280 50 200 50Z" fill="#0057A8" />
          <path d="M200 80 C140 80 90 140 90 200 C90 250 108 285 108 345 C108 405 90 440 108 490 C126 540 158 558 200 558" stroke="#0057A8" strokeWidth="4" fill="none" />
        </svg>
      </div>

      <div className="container-x relative z-10 grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        {/* Left Content */}
        <div style={{animation: 'fade-up 0.8s ease-out forwards'}}>
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold" style={{background: 'rgba(0,87,168,0.08)', color: '#0057A8', border: '1px solid rgba(0,87,168,0.15)'}}>
            <Sparkles size={15} className="text-gold" style={{color: '#E8A020'}} />
            <span style={{fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '0.15em'}}>PAKISTAN&apos;S #1 DENTAL CENTER</span>
          </div>

          <h1 style={{fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2.8rem, 6vw, 5rem)', lineHeight: '1.05', fontWeight: 700, color: '#0A0F1E'}}>
            Your Perfect
            <span className="block" style={{background: 'linear-gradient(135deg, #0057A8 0%, #00B8A9 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>
              Smile Starts
            </span>
            <span className="block italic" style={{color: '#0A0F1E'}}>Right Here</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed" style={{color: '#4B5675', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300}}>
            World-class dental care in Lahore across <strong style={{fontWeight: 600, color: '#0057A8'}}>17 specialties</strong>. From routine checkups to advanced implants — we give you a reason to smile with confidence.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/appointments" className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white transition-all hover:shadow-xl hover:-translate-y-0.5" style={{background: 'linear-gradient(135deg, #0057A8, #003d7a)', boxShadow: '0 8px 30px rgba(0,87,168,0.35)', fontFamily: "'Plus Jakarta Sans', sans-serif"}}>
              Book Free Consultation
              <ChevronRight size={18} />
            </a>
            <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold transition-all hover:-translate-y-0.5" style={{background: 'white', color: '#0057A8', border: '2px solid #0057A8', boxShadow: '0 4px 20px rgba(0,87,168,0.1)', fontFamily: "'Plus Jakarta Sans', sans-serif"}}>
              <Phone size={16} />
              Call Now
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-10 flex flex-wrap gap-5 text-sm">
            {[
              { icon: Star, text: '4.9/5 Rating', sub: '2,000+ Reviews', color: '#E8A020', bg: '#FFF8E7' },
              { icon: ShieldCheck, text: 'Certified', sub: 'Specialists', color: '#00B8A9', bg: '#E0F8F6' },
              { icon: Clock, text: '24/7', sub: 'Emergency', color: '#0057A8', bg: '#E8F2FF' },
            ].map(({ icon: Icon, text, sub, color, bg }) => (
              <div key={text} className="flex items-center gap-3 rounded-2xl px-4 py-3" style={{background: bg}}>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{background: color}}>
                  <Icon size={16} color="white" />
                </div>
                <div>
                  <p className="font-bold text-sm" style={{color: '#0A0F1E', fontFamily: "'Plus Jakarta Sans', sans-serif"}}>{text}</p>
                  <p className="text-xs" style={{color: '#4B5675'}}>{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Image Stack */}
        <div className="relative">
          {/* Main image */}
          <div className="relative mx-auto max-w-md">
            <div className="relative aspect-[3/4] overflow-hidden shadow-2xl" style={{borderRadius: '2rem 2rem 4rem 2rem', boxShadow: '0 30px 80px rgba(0,87,168,0.25)'}}>
              <Image
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=1000&fit=crop&crop=face"
                alt="Professional dentist treating patient with modern dental equipment"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0" style={{background: 'linear-gradient(to top, rgba(0,87,168,0.3) 0%, transparent 60%)'}} />
            </div>

            {/* Floating cards */}
            <div className="animate-float absolute -left-6 bottom-12 rounded-2xl bg-white px-5 py-4 shadow-2xl" style={{borderLeft: '4px solid #00B8A9'}}>
              <p style={{fontFamily: "'Cormorant Garamond', serif", fontSize: '2rem', fontWeight: 700, color: '#0057A8', lineHeight: 1}}>50K+</p>
              <p style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: '#4B5675', marginTop: '2px'}}>Happy Patients</p>
            </div>

            <div className="animate-float-delay absolute -right-6 top-12 rounded-2xl bg-white px-5 py-4 shadow-2xl" style={{borderLeft: '4px solid #0057A8'}}>
              <p style={{fontFamily: "'Cormorant Garamond', serif", fontSize: '2rem', fontWeight: 700, color: '#00B8A9', lineHeight: 1}}>15+</p>
              <p style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: '#4B5675', marginTop: '2px'}}>Years Excellence</p>
            </div>

            {/* Decorative circle */}
            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full opacity-20" style={{background: 'linear-gradient(135deg, #0057A8, #00B8A9)'}} />
            <div className="absolute -top-4 -left-4 h-16 w-16 rounded-full opacity-15" style={{background: '#E8A020'}} />
          </div>

          {/* Scroll hint */}
          <div className="mt-8 flex justify-center">
            <div className="flex flex-col items-center gap-2 opacity-50">
              <p style={{fontFamily: "'Space Mono', monospace", fontSize: '10px', letterSpacing: '0.2em', color: '#4B5675'}}>SCROLL TO EXPLORE</p>
              <div className="h-10 w-5 rounded-full border-2 border-neutral-mid/40 flex justify-center pt-1.5">
                <div className="h-2 w-0.5 rounded-full bg-primary animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
