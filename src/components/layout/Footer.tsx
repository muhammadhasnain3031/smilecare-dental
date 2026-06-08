import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';
import { services } from '@/data/services';
import { ServiceIcon } from '@/components/ui/DentalIcons';
import { SITE } from '@/lib/seo';
import { WHATSAPP_LINK } from '@/lib/utils';

const quickLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Our Doctors', href: '/doctors' },
  { name: 'Blog', href: '/blog' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Patient Info', href: '/patient-info' },
  { name: 'Emergency', href: '/emergency' },
];

const hours = [
  { day: 'Monday – Friday', time: '9:00 AM – 7:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 5:00 PM' },
  { day: 'Sunday', time: 'Emergency Only' },
];

export function Footer() {
  return (
    <footer className="bg-neutral-dark text-white/80">
      <div className="container-x grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
              <ServiceIcon name="tooth" width={22} height={22} />
            </span>
            <span className="font-serif text-lg font-bold text-white">SmileCare</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            World-class dental care in Lahore. 17 specialties, 50+ expert dentists, one trusted destination for your smile.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="Facebook" className="rounded-full bg-white/10 p-2 hover:bg-accent"><Facebook size={16} /></a>
            <a href="#" aria-label="Instagram" className="rounded-full bg-white/10 p-2 hover:bg-accent"><Instagram size={16} /></a>
            <a href="#" aria-label="Twitter" className="rounded-full bg-white/10 p-2 hover:bg-accent"><Twitter size={16} /></a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-base font-bold text-white">Services</h3>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-accent">{s.name}</Link>
              </li>
            ))}
            <li><Link href="/services" className="font-semibold text-accent">View all 17 →</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-base font-bold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.name}><Link href={l.href} className="hover:text-accent">{l.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-base font-bold text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 text-accent" /> {SITE.address}</li>
            <li><a href={`tel:${SITE.phone}`} className="flex items-center gap-2 hover:text-accent"><Phone size={16} className="text-accent" /> {SITE.phone}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-accent"><Mail size={16} className="text-accent" /> {SITE.email}</a></li>
            <li><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-success hover:brightness-110"><MessageCircle size={16} /> WhatsApp Us</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-base font-bold text-white">Working Hours</h3>
          <table className="w-full text-sm">
            <tbody>
              {hours.map((h) => (
                <tr key={h.day} className="border-b border-white/10">
                  <td className="py-2 pr-2">{h.day}</td>
                  <td className="py-2 text-right font-mono text-xs text-accent">{h.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} SmileCare Dental Center. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-accent">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-accent">Terms</Link>
            <Link href="/sitemap.xml" className="hover:text-accent">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
