import type { Metadata } from 'next';
import Image from 'next/image';
import { Target, Eye, Heart, Check } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stats } from '@/components/sections/Stats';
import { AppointmentCTA } from '@/components/sections/AppointmentCTA';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About Us',
  description: 'Learn about SmileCare Dental Center — our mission, values, and the expert team behind world-class dental care in Lahore.',
  path: '/about',
});

const values = [
  { icon: Target, title: 'Our Mission', desc: 'To deliver exceptional, accessible dental care that improves lives across our community.' },
  { icon: Eye, title: 'Our Vision', desc: 'To be Pakistan\u2019s most trusted dental destination, setting the standard for excellence.' },
  { icon: Heart, title: 'Our Values', desc: 'Compassion, integrity, and an unwavering commitment to patient wellbeing.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About SmileCare"
        subtitle="Where science meets your smile — a legacy of trusted dental care in Lahore."
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'About' }]}
      />
      <section className="py-16">
        <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image src="https://picsum.photos/seed/about-clinic/800/600" alt="SmileCare Dental Center" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div>
            <SectionHeading eyebrow="Our Story" title="15+ Years of Caring for Smiles" center={false} />
            <p className="mt-4 text-neutral-mid">SmileCare Dental Center was founded with a simple belief: everyone deserves access to world-class dental care delivered with warmth and expertise. What began as a single clinic has grown into a comprehensive center spanning all 17 dental specialties.</p>
            <p className="mt-4 text-neutral-mid">Today, our team of over 50 specialists serves thousands of patients each year, combining the latest technology with a genuinely human approach to care.</p>
            <ul className="mt-6 space-y-2">
              {['State-of-the-art facility', 'Internationally trained specialists', 'Patient-first philosophy', 'Affordable, transparent pricing'].map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm font-medium text-neutral-dark"><Check size={18} className="text-success" /> {p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Stats />
      <section className="py-16">
        <div className="container-x grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-neutral-light bg-white p-8 text-center shadow-sm">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-light text-accent"><v.icon size={26} /></span>
              <h3 className="mt-5 text-xl font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-neutral-mid">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <AppointmentCTA />
    </>
  );
}
