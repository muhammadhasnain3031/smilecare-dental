import Image from 'next/image';
import Link from 'next/link';
import { doctors } from '@/data/doctors';
import { Badge } from '@/components/ui/Badge';
import { ArrowRight, Star } from 'lucide-react';

export function DoctorsPreview() {
  const featured = doctors.slice(0, 4);
  return (
    <section className="py-24 bg-white">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span style={{fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '0.25em', color: '#00B8A9', textTransform: 'uppercase'}}>Meet Our Team</span>
            <h2 className="mt-2" style={{fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, color: '#0A0F1E', lineHeight: 1.1}}>
              Dentists You Can<br />
              <span style={{color: '#0057A8', fontStyle: 'italic'}}>Trust & Love</span>
            </h2>
          </div>
          <a href="/doctors" className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-sm shrink-0" style={{fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#0057A8', border: '2px solid #0057A8', transition: 'all 0.3s'}}>
            Meet Full Team <ArrowRight size={15} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((d) => (
            <Link key={d.slug} href={`/doctors/${d.slug}`} className="group">
              <div className="relative overflow-hidden shadow-lg transition-all" style={{borderRadius: '1.5rem', boxShadow: '0 8px 30px rgba(0,87,168,0.1)', transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)'}}>
                {/* Image */}
                <div className="relative overflow-hidden" style={{aspectRatio: '3/4'}}>
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0" style={{background: 'linear-gradient(to top, rgba(0,15,40,0.9) 0%, rgba(0,15,40,0.3) 50%, transparent 100%)'}} />

                  {/* Experience badge */}
                  <div className="absolute top-4 right-4 rounded-full px-3 py-1.5" style={{background: 'rgba(0,87,168,0.85)', backdropFilter: 'blur(10px)'}}>
                    <p style={{fontFamily: "'Space Mono', monospace", fontSize: '10px', color: 'white', letterSpacing: '0.1em'}}>{d.experienceYears}+ YRS</p>
                  </div>

                  {/* Doctor info */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-2">
                      {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="#E8A020" color="#E8A020" />)}
                      <span style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.7)', marginLeft: '4px'}}>5.0</span>
                    </div>
                    <h3 style={{fontFamily: "'Cormorant Garamond', serif", fontSize: '1.25rem', fontWeight: 700, color: 'white'}}>{d.name}</h3>
                    <p style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginTop: '2px', fontWeight: 300}}>{d.specialty}</p>
                  </div>
                </div>
              </div>

              {/* Hover view profile */}
              <div className="mt-3 flex items-center justify-between px-1 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <span style={{fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#0057A8', fontWeight: 600}}>View Profile</span>
                <ArrowRight size={15} style={{color: '#0057A8'}} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
