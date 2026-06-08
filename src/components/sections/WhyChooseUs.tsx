import Image from 'next/image';
import { Award, Microscope, HeartHandshake, Clock, ShieldCheck, Wallet } from 'lucide-react';

const reasons = [
  { icon: Award, title: 'Expert Specialists', desc: 'Board-certified dentists across all 17 dental specialties.', color: '#0057A8', bg: '#E8F2FF' },
  { icon: Microscope, title: 'Latest Technology', desc: 'Digital imaging, laser dentistry, and CBCT for precise care.', color: '#00B8A9', bg: '#E0F8F6' },
  { icon: HeartHandshake, title: 'Patient-First Care', desc: 'Gentle, personalized treatment with your comfort in mind.', color: '#E8A020', bg: '#FFF8E7' },
  { icon: Clock, title: '24/7 Emergency', desc: 'Round-the-clock emergency dental support when you need it.', color: '#FF6B6B', bg: '#FFF0F0' },
  { icon: ShieldCheck, title: 'Sterilized & Safe', desc: 'Hospital-grade sterilization and strict safety protocols.', color: '#38a169', bg: '#F0FFF4' },
  { icon: Wallet, title: 'Flexible Payments', desc: 'EMI plans and insurance support to fit every budget.', color: '#805ad5', bg: '#F3F0FF' },
];

export function WhyChooseUs() {
  return (
    <section className="py-24" style={{background: '#f4f7ff'}}>
      <div className="container-x grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        {/* Image side */}
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-square overflow-hidden shadow-2xl" style={{borderRadius: '3rem 1rem 3rem 1rem', boxShadow: '0 30px 80px rgba(0,87,168,0.2)'}}>
            <Image
              src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&h=800&fit=crop"
              alt="Modern SmileCare dental clinic interior with advanced equipment"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0" style={{background: 'linear-gradient(to top right, rgba(0,87,168,0.3) 0%, transparent 60%)'}} />
          </div>
          {/* Accent shapes */}
          <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full opacity-30" style={{background: 'linear-gradient(135deg, #00B8A9, #0057A8)'}} />
          <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-2xl opacity-20" style={{background: '#E8A020', transform: 'rotate(15deg)'}} />

          {/* Floating achievement card */}
          <div className="absolute bottom-8 -right-8 rounded-2xl bg-white px-5 py-4 shadow-2xl hidden lg:block" style={{border: '1px solid rgba(0,87,168,0.1)'}}>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{background: 'linear-gradient(135deg, #0057A8, #00B8A9)'}}>
                <Award size={20} color="white" />
              </div>
              <div>
                <p style={{fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '1.1rem', color: '#0A0F1E'}}>Award Winning</p>
                <p style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: '#4B5675'}}>Best Dental Clinic 2024</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content side */}
        <div className="order-1 lg:order-2">
          <span style={{fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '0.25em', color: '#00B8A9', textTransform: 'uppercase'}}>Why SmileCare</span>
          <h2 className="mt-3" style={{fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, color: '#0A0F1E', lineHeight: 1.1}}>
            A Smarter, Kinder Way to<br />
            <span style={{color: '#0057A8', fontStyle: 'italic'}}>Care for Your Smile</span>
          </h2>
          <p className="mt-4 mb-10" style={{fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#4B5675', fontWeight: 300, lineHeight: 1.8}}>
            We blend advanced science with genuine compassion to deliver dental care you can trust — every visit, every treatment.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="flex gap-4 rounded-2xl p-4 transition-all hover:-translate-y-1"
                style={{background: 'white', border: '1px solid rgba(0,87,168,0.06)', boxShadow: '0 2px 12px rgba(0,87,168,0.06)', transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)'}}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{background: r.bg}}>
                  <r.icon size={20} style={{color: r.color}} />
                </span>
                <div>
                  <h3 style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, color: '#0A0F1E', fontSize: '14px'}}>{r.title}</h3>
                  <p style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: '#4B5675', marginTop: '3px', lineHeight: 1.5, fontWeight: 300}}>{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
