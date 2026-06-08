import type { Metadata } from 'next';
import Image from 'next/image';
import { Quote, Play } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import { PageHero } from '@/components/sections/PageHero';
import { StarRating } from '@/components/ui/StarRating';
import { AppointmentCTA } from '@/components/sections/AppointmentCTA';
import { formatDate } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Patient Testimonials',
  description: 'Read what our patients say about their experience at SmileCare Dental Center. Real stories, real smiles.',
  path: '/testimonials',
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Patient Testimonials"
        subtitle="Real stories from the people who trusted us with their smiles."
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Testimonials' }]}
      />
      <section className="py-16">
        <div className="container-x grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.id} className="rounded-2xl border border-neutral-light bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <Quote size={32} className="text-accent/30" />
                <StarRating rating={t.rating} size={14} />
              </div>
              <blockquote className="mt-3 text-sm leading-relaxed text-neutral-mid">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="relative h-11 w-11 overflow-hidden rounded-full">
                  <Image src={t.image} alt={t.name} fill className="object-cover" sizes="44px" />
                  {t.video && <span className="absolute inset-0 flex items-center justify-center bg-neutral-dark/40 text-white"><Play size={14} className="fill-white" /></span>}
                </span>
                <span>
                  <span className="block text-sm font-bold text-neutral-dark">{t.name}</span>
                  <span className="block text-xs text-neutral-mid">{t.treatment} · {formatDate(t.date)}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <AppointmentCTA />
    </>
  );
}
