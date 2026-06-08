import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Award, Languages, GraduationCap, Check, Star } from 'lucide-react';
import { doctors, getDoctor } from '@/data/doctors';
import { getService } from '@/data/services';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { StarRating } from '@/components/ui/StarRating';
import { formatDate } from '@/lib/utils';
import { pageMetadata, doctorSchema } from '@/lib/seo';

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const doctor = getDoctor(params.slug);
  if (!doctor) return {};
  return pageMetadata({
    title: doctor.name,
    description: `${doctor.name}, ${doctor.title} at SmileCare. ${doctor.bio.slice(0, 120)}`,
    path: `/doctors/${doctor.slug}`,
    image: doctor.image,
  });
}

export default function DoctorDetailPage({ params }: { params: { slug: string } }) {
  const doctor = getDoctor(params.slug);
  if (!doctor) notFound();

  const service = getService(doctor.specialtySlug);
  const avgRating = doctor.reviews.reduce((a, r) => a + r.rating, 0) / (doctor.reviews.length || 1);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(doctorSchema({ name: doctor.name, specialty: doctor.specialty, image: doctor.image })) }} />

      <PageHero
        title={doctor.name}
        subtitle={doctor.title}
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Doctors', href: '/doctors' }, { name: doctor.name }]}
      />

      <section className="py-16">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="overflow-hidden rounded-2xl border border-neutral-light bg-white shadow-sm">
              <div className="relative aspect-[3/4]">
                <Image src={doctor.image} alt={doctor.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2">
                  <StarRating rating={Math.round(avgRating)} />
                  <span className="text-sm font-semibold text-neutral-dark">{avgRating.toFixed(1)}</span>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-neutral-mid">
                  <li className="flex items-center gap-2"><Award size={16} className="text-accent" /> {doctor.experienceYears}+ years experience</li>
                  <li className="flex items-center gap-2"><Languages size={16} className="text-accent" /> {doctor.languages.join(', ')}</li>
                  {service && <li className="flex items-center gap-2"><Star size={16} className="text-accent" /> {service.name}</li>}
                </ul>
                <div className="mt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-neutral-dark">Availability</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {doctor.availability.map((a) => (
                      <Badge key={a} tone="accent">{a}</Badge>
                    ))}
                  </div>
                </div>
                <Button href="/appointments" className="mt-6 w-full">Book Appointment</Button>
              </div>
            </div>
          </div>

          {/* Main */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold">About {doctor.name}</h2>
            <p className="mt-3 text-neutral-mid">{doctor.bio}</p>

            <div className="mt-8">
              <h3 className="text-lg font-bold">Areas of Expertise</h3>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {doctor.specializations.map((s) => (
                  <span key={s} className="flex items-center gap-2 text-sm text-neutral-mid">
                    <Check size={16} className="text-success" /> {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-bold">Education & Training</h3>
              <ol className="mt-4 space-y-4 border-l-2 border-accent-light pl-5">
                {doctor.education.map((e) => (
                  <li key={e.qualification} className="relative">
                    <span className="absolute -left-[1.65rem] flex h-6 w-6 items-center justify-center rounded-full bg-accent-light text-accent">
                      <GraduationCap size={13} />
                    </span>
                    <p className="font-mono text-xs text-accent">{e.year}</p>
                    <p className="font-semibold text-neutral-dark">{e.qualification}</p>
                    <p className="text-sm text-neutral-mid">{e.institution}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-bold">Achievements</h3>
              <ul className="mt-3 space-y-2">
                {doctor.achievements.map((a) => (
                  <li key={a} className="flex items-start gap-2 text-sm text-neutral-mid">
                    <Star size={15} className="mt-0.5 fill-gold text-gold" /> {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-neutral-light py-16">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="Patient Reviews" title={`What Patients Say About ${doctor.name.split(' ')[1] ? 'Dr. ' + doctor.name.split(' ')[1] : doctor.name}`} />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {doctor.reviews.map((r, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-dark">{r.patient}</span>
                  <StarRating rating={r.rating} size={14} />
                </div>
                <p className="mt-1 text-xs text-neutral-mid">{formatDate(r.date)}</p>
                <p className="mt-3 text-sm text-neutral-mid">“{r.comment}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
