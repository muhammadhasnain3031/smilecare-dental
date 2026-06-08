import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { AppointmentForm } from '@/components/forms/AppointmentForm';
import { Phone, Clock, ShieldCheck } from 'lucide-react';
import { SITE } from '@/lib/seo';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Book an Appointment',
  description: 'Book your dental appointment at SmileCare Dental Center in Lahore. Choose your specialist, date, and time in just a few clicks.',
  path: '/appointments',
});

export default function AppointmentsPage() {
  return (
    <>
      <PageHero
        title="Book Your Appointment"
        subtitle="Schedule your visit in three simple steps. We will confirm by SMS and email."
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Appointments' }]}
      />
      <section className="py-16">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AppointmentForm />
          </div>
          <aside className="space-y-6">
            <div className="rounded-2xl border border-neutral-light bg-white p-6 shadow-sm">
              <h3 className="font-bold text-neutral-dark">Need help booking?</h3>
              <p className="mt-2 text-sm text-neutral-mid">Call us directly and our team will assist you.</p>
              <a href={`tel:${SITE.phone}`} className="mt-3 flex items-center gap-2 font-semibold text-primary"><Phone size={18} /> {SITE.phone}</a>
            </div>
            <div className="rounded-2xl bg-accent-light p-6">
              <ul className="space-y-3 text-sm text-neutral-dark">
                <li className="flex items-center gap-2"><Clock size={16} className="text-accent" /> Same-day appointments available</li>
                <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-accent" /> Free first consultation</li>
                <li className="flex items-center gap-2"><Phone size={16} className="text-accent" /> 24/7 emergency support</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
