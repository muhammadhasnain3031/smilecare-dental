import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { services, getService } from '@/data/services';
import { doctors } from '@/data/doctors';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ServiceIcon } from '@/components/ui/DentalIcons';
import { cn } from '@/lib/utils';
import { pageMetadata, serviceSchema, faqSchema } from '@/lib/seo';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  return pageMetadata({
    title: service.name,
    description: service.shortDesc,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const relatedDoctors = doctors.filter((d) => d.specialtySlug === service.slug).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema({ name: service.name, description: service.shortDesc })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(service.faqs)) }} />

      <PageHero
        title={service.name}
        subtitle={service.shortDesc}
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: service.name }]}
      />

      {/* Overview */}
      <section className="py-16">
        <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-light text-accent">
              <ServiceIcon name={service.icon} width={30} height={30} />
            </span>
            <Badge tone="primary" className="mt-4">{service.category}</Badge>
            <h2 className="mt-4 text-3xl font-bold">About {service.name}</h2>
            {service.nameUrdu && <p className="mt-1 font-mono text-sm text-accent">{service.nameUrdu}</p>}
            <p className="mt-4 text-neutral-mid">{service.longDesc}</p>
            <div className="mt-6">
              <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-dark">Procedures We Offer</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.procedures.map((p) => (
                  <Badge key={p} tone="neutral">{p}</Badge>
                ))}
              </div>
            </div>
            <Button href="/appointments" className="mt-8">Book This Treatment <ArrowRight size={16} /></Button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image src={service.image} alt={service.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* Benefits + Who needs it */}
      <section className="bg-neutral-light py-16">
        <div className="container-x grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h3 className="text-xl font-bold">Key Benefits</h3>
            <ul className="mt-5 space-y-3">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-neutral-mid">
                  <Check size={18} className="mt-0.5 shrink-0 text-success" /> {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h3 className="text-xl font-bold">Who Needs It?</h3>
            <ul className="mt-5 space-y-3">
              {service.whoNeedsIt.map((w) => (
                <li key={w} className="flex items-start gap-3 text-sm text-neutral-mid">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" /> {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16">
        <div className="container-x">
          <SectionHeading eyebrow="How It Works" title="Our Treatment Process" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <div key={step.title} className="relative rounded-2xl border border-neutral-light bg-white p-6">
                <span className="font-serif text-4xl font-bold text-accent/30">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-lg font-bold text-neutral-dark">{step.title}</h3>
                <p className="mt-2 text-sm text-neutral-mid">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-neutral-light py-16">
        <div className="container-x">
          <SectionHeading eyebrow="Transparent Pricing" title="Treatment Packages" subtitle="Clear, upfront pricing with no hidden fees. EMI options available." />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.pricing.map((tier, i) => (
              <div
                key={tier.name}
                className={cn(
                  'rounded-2xl border bg-white p-8 shadow-sm',
                  i === 1 ? 'border-primary shadow-lg ring-2 ring-primary/20' : 'border-neutral-light'
                )}
              >
                {i === 1 && <Badge tone="primary" className="mb-3">Most Popular</Badge>}
                <h3 className="text-lg font-bold text-neutral-dark">{tier.name}</h3>
                <p className="mt-2 font-serif text-3xl font-bold text-primary">{tier.price}</p>
                <ul className="mt-5 space-y-2">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-neutral-mid">
                      <Check size={16} className="mt-0.5 shrink-0 text-success" /> {f}
                    </li>
                  ))}
                </ul>
                <Button href="/appointments" variant={i === 1 ? 'primary' : 'outline'} className="mt-6 w-full">Choose {tier.name}</Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related doctors */}
      {relatedDoctors.length > 0 && (
        <section className="py-16">
          <div className="container-x">
            <SectionHeading eyebrow="Our Specialists" title={`${service.name} Experts`} />
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {relatedDoctors.map((d) => (
                <Link key={d.slug} href={`/doctors/${d.slug}`} className="group flex items-center gap-4 rounded-2xl border border-neutral-light bg-white p-5 hover:shadow-lg">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                    <Image src={d.image} alt={d.name} fill className="object-cover" sizes="64px" />
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-dark group-hover:text-primary">{d.name}</h3>
                    <p className="text-xs text-neutral-mid">{d.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="bg-neutral-light py-16">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="FAQ" title={`${service.name} Questions`} />
          <div className="mt-10">
            <Accordion items={service.faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
