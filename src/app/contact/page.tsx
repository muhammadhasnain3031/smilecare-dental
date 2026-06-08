import type { Metadata } from 'next';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { ContactForm } from '@/components/forms/ContactForm';
import { MapSection } from '@/components/sections/MapSection';
import { SITE, pageMetadata } from '@/lib/seo';
import { WHATSAPP_LINK } from '@/lib/utils';

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us',
  description: 'Get in touch with SmileCare Dental Center in Lahore. Call, email, or send us a message — we are here to help.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in Touch"
        subtitle="Questions, feedback, or ready to book? We would love to hear from you."
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Contact' }]}
      />
      <section className="py-16">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Send Us a Message</h2>
            <p className="mt-2 text-neutral-mid">We typically respond within a few hours during business hours.</p>
            <div className="mt-8"><ContactForm /></div>
          </div>
          <div className="space-y-4">
            <a href={`tel:${SITE.phone}`} className="flex items-center gap-4 rounded-2xl border border-neutral-light bg-white p-5 hover:shadow-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-accent"><Phone size={22} /></span>
              <span><span className="block text-sm text-neutral-mid">Call us</span><span className="font-bold text-neutral-dark">{SITE.phone}</span></span>
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-4 rounded-2xl border border-neutral-light bg-white p-5 hover:shadow-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-accent"><Mail size={22} /></span>
              <span><span className="block text-sm text-neutral-mid">Email us</span><span className="font-bold text-neutral-dark">{SITE.email}</span></span>
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-neutral-light bg-white p-5 hover:shadow-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10 text-success"><MessageCircle size={22} /></span>
              <span><span className="block text-sm text-neutral-mid">WhatsApp</span><span className="font-bold text-neutral-dark">Chat with us</span></span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-neutral-light bg-white p-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-accent"><MapPin size={22} /></span>
              <span><span className="block text-sm text-neutral-mid">Visit us</span><span className="font-bold text-neutral-dark">{SITE.address}</span></span>
            </div>
          </div>
        </div>
      </section>
      <MapSection />
    </>
  );
}
