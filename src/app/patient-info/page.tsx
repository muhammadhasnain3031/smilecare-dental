import type { Metadata } from 'next';
import { FileText, CreditCard, ClipboardList, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Accordion } from '@/components/ui/Accordion';
import { Insurance } from '@/components/sections/Insurance';
import { generalFaqs } from '@/data/faqs';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Patient Information',
  description: 'Everything new and returning patients need to know about visiting SmileCare Dental Center — forms, payments, insurance, and FAQs.',
  path: '/patient-info',
});

const cards = [
  { icon: ClipboardList, title: 'New Patients', desc: 'Arrive 15 minutes early to complete your registration and medical history forms.' },
  { icon: FileText, title: 'What to Bring', desc: 'Valid ID, previous dental records or X-rays, insurance details, and a list of medications.' },
  { icon: CreditCard, title: 'Payment Options', desc: 'Cash, cards, bank transfer, and flexible EMI plans for major treatments.' },
  { icon: ShieldCheck, title: 'Your Privacy', desc: 'All patient records are kept strictly confidential and securely stored.' },
];

export default function PatientInfoPage() {
  return (
    <>
      <PageHero
        title="Patient Information"
        subtitle="Everything you need to know before your visit."
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Patient Info' }]}
      />
      <section className="py-16">
        <div className="container-x grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div key={c.title} className="rounded-2xl border border-neutral-light bg-white p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-accent"><c.icon size={24} /></span>
              <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-neutral-mid">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <Insurance />
      <section className="py-16">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="mt-10"><Accordion items={generalFaqs} /></div>
        </div>
      </section>
    </>
  );
}
