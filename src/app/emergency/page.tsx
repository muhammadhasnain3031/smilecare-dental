import type { Metadata } from 'next';
import { Phone, AlertTriangle, Clock, MapPin, Check } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { SITE, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Emergency Dental Care',
  description: '24/7 emergency dental care in Lahore. Severe toothache, broken tooth, or dental trauma? Call SmileCare now.',
  path: '/emergency',
});

const emergencies = ['Severe toothache', 'Knocked-out tooth', 'Broken or chipped tooth', 'Lost filling or crown', 'Dental abscess or swelling', 'Bleeding after extraction', 'Jaw injury', 'Object stuck between teeth'];
const steps = [
  { title: 'Stay Calm', desc: 'Take a deep breath. Most dental emergencies can be managed.' },
  { title: 'Call Us', desc: 'Phone our 24/7 emergency line immediately for guidance.' },
  { title: 'First Aid', desc: 'Follow our instructions — rinse, apply cold compress, save any tooth fragments.' },
  { title: 'Come In', desc: 'We will see you as quickly as possible, day or night.' },
];

export default function EmergencyPage() {
  return (
    <>
      <section className="bg-danger text-white">
        <div className="container-x py-12 text-center sm:py-16">
          <AlertTriangle size={48} className="mx-auto" />
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-5xl">Dental Emergency?</h1>
          <p className="mx-auto mt-4 max-w-xl text-white/90">We are here 24/7. Do not wait — call us now and we will guide you through it.</p>
          <a href={`tel:${SITE.phone}`} className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-bold text-danger shadow-lg hover:scale-105 transition-transform">
            <Phone size={24} /> {SITE.phone}
          </a>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <SectionHeading eyebrow="What We Treat" title="Common Dental Emergencies" />
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
            {emergencies.map((e) => (
              <div key={e} className="flex items-center gap-3 rounded-xl border border-neutral-light bg-white p-4">
                <Check size={18} className="text-danger" /> <span className="text-sm font-medium text-neutral-dark">{e}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-light py-16">
        <div className="container-x">
          <SectionHeading eyebrow="What To Do" title="Steps to Take in an Emergency" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <span className="font-serif text-4xl font-bold text-danger/30">{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-neutral-mid">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-neutral-light p-6"><Clock className="text-accent" /> <span className="font-semibold">Available 24 hours, 7 days a week</span></div>
          <div className="flex items-center gap-3 rounded-2xl border border-neutral-light p-6"><MapPin className="text-accent" /> <span className="font-semibold">{SITE.address}</span></div>
          <div className="flex items-center gap-3 rounded-2xl border border-neutral-light p-6"><Phone className="text-accent" /> <a href={`tel:${SITE.phone}`} className="font-semibold">{SITE.phone}</a></div>
        </div>
        <div className="container-x mt-8 text-center">
          <Button href="/appointments" size="lg">Or Book a Regular Appointment</Button>
        </div>
      </section>
    </>
  );
}
