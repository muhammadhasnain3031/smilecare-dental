import { Phone, Calendar, MessageCircle } from 'lucide-react';
import { SITE } from '@/lib/seo';

export function AppointmentCTA() {
  return (
    <section className="py-24 relative overflow-hidden" style={{background: 'linear-gradient(135deg, #0057A8 0%, #003d7a 40%, #00B8A9 100%)'}}>
      {/* Decorative */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full opacity-10" style={{background: 'white'}} />
        <div className="absolute -bottom-10 -left-10 h-60 w-60 rounded-full opacity-10" style={{background: 'white'}} />
        <svg className="absolute right-0 top-0 h-full opacity-5" viewBox="0 0 300 600" fill="none">
          <path d="M150 20 C90 20 40 80 40 150 C40 200 55 230 55 280 C55 330 40 360 55 410 C70 460 100 480 150 480 C200 480 230 460 245 410 C260 360 245 330 245 280 C245 230 260 200 260 150 C260 80 210 20 150 20Z" fill="white"/>
        </svg>
      </div>

      <div className="container-x relative z-10 text-center">
        <span style={{fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase'}}>Ready to Transform?</span>
        <h2 className="mt-3 mb-4" style={{fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, color: 'white', lineHeight: 1.1}}>
          Your Dream Smile is<br />
          <span style={{fontStyle: 'italic'}}>One Click Away</span>
        </h2>
        <p className="mb-10 mx-auto max-w-lg" style={{fontFamily: "'Plus Jakarta Sans', sans-serif", color: 'rgba(255,255,255,0.75)', fontWeight: 300, lineHeight: 1.7}}>
          Book your free consultation today. Our specialists are ready to create a personalized treatment plan just for you.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a href="/appointments" className="inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold transition-all hover:-translate-y-1 hover:shadow-2xl" style={{background: 'white', color: '#0057A8', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, boxShadow: '0 8px 30px rgba(0,0,0,0.2)'}}>
            <Calendar size={18} />
            Book Free Consultation
          </a>
          <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold transition-all hover:-translate-y-1" style={{background: 'rgba(255,255,255,0.12)', color: 'white', border: '2px solid rgba(255,255,255,0.3)', fontFamily: "'Plus Jakarta Sans', sans-serif", backdropFilter: 'blur(10px)'}}>
            <Phone size={18} />
            Call {SITE.phone}
          </a>
          <a href="https://wa.me/923001234567" className="inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold transition-all hover:-translate-y-1" style={{background: '#25D366', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600}}>
            <MessageCircle size={18} />
            WhatsApp Us
          </a>
        </div>

        {/* Trust line */}
        <p className="mt-10 text-sm" style={{fontFamily: "'Plus Jakarta Sans', sans-serif", color: 'rgba(255,255,255,0.5)'}}>
          ✓ No commitment required &nbsp;·&nbsp; ✓ Free X-ray included &nbsp;·&nbsp; ✓ Same-day appointments available
        </p>
      </div>
    </section>
  );
}
