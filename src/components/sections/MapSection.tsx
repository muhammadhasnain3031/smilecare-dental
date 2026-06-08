import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SITE } from '@/lib/seo';

export function MapSection() {
  return (
    <section className="bg-neutral-dark text-white">
      <div className="container-x grid grid-cols-1 gap-0 lg:grid-cols-2">
        <div className="flex flex-col justify-center py-16 pr-0 lg:pr-12">
          <p className="label-mono mb-3">Visit Us</p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Conveniently Located in Lahore</h2>
          <p className="mt-4 text-white/70">Easy to reach, with ample parking and a welcoming, modern facility.</p>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-start gap-3"><MapPin size={20} className="mt-0.5 text-accent" /> <span>{SITE.address}</span></li>
            <li><a href={`tel:${SITE.phone}`} className="flex items-center gap-3 hover:text-accent"><Phone size={20} className="text-accent" /> {SITE.phone}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-accent"><Mail size={20} className="text-accent" /> {SITE.email}</a></li>
            <li className="flex items-start gap-3"><Clock size={20} className="mt-0.5 text-accent" /> <span>Mon–Sat: 9 AM – 7 PM<br />Sunday: Emergency Only</span></li>
          </ul>
        </div>
        <div className="relative min-h-[320px] overflow-hidden">
          <iframe
            title="SmileCare location map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=74.30%2C31.50%2C74.40%2C31.58&layer=mapnik"
            className="absolute inset-0 h-full w-full border-0 grayscale"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
