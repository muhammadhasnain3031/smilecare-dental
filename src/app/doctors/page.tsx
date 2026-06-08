import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Languages, Award } from 'lucide-react';
import { doctors } from '@/data/doctors';
import { PageHero } from '@/components/sections/PageHero';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { AppointmentCTA } from '@/components/sections/AppointmentCTA';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Our Doctors',
  description: 'Meet the expert dental specialists at SmileCare Dental Center — board-certified dentists dedicated to your smile.',
  path: '/doctors',
});

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        title="Meet Our Specialists"
        subtitle="A team of board-certified experts committed to gentle, world-class dental care."
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Doctors' }]}
      />
      <section className="py-16">
        <div className="container-x grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((d) => (
            <div key={d.slug} className="overflow-hidden rounded-2xl border border-neutral-light bg-white shadow-sm transition-all hover:shadow-xl">
              <Link href={`/doctors/${d.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={d.image} alt={d.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                  <Badge tone="accent" className="absolute right-3 top-3">{d.specialty}</Badge>
                </div>
              </Link>
              <div className="p-6">
                <h2 className="text-lg font-bold text-neutral-dark">{d.name}</h2>
                <p className="text-sm text-primary">{d.title}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-neutral-mid">
                  <span className="flex items-center gap-1"><Award size={14} /> {d.experienceYears}+ years</span>
                  <span className="flex items-center gap-1"><Languages size={14} /> {d.languages.join(', ')}</span>
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-neutral-mid">{d.bio}</p>
                <div className="mt-4 flex gap-2">
                  <Button href={`/doctors/${d.slug}`} variant="outline" size="sm">View Profile</Button>
                  <Button href="/appointments" size="sm">Book</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <AppointmentCTA />
    </>
  );
}
