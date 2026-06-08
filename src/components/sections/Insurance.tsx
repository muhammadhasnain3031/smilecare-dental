import Image from 'next/image';
import { insuranceProviders, paymentMethods } from '@/data/insurance';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';

export function Insurance() {
  return (
    <section className="py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Insurance & Payments"
          title="Care That Fits Your Budget"
          subtitle="We work with major insurance providers and offer flexible payment options."
        />
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {insuranceProviders.map((p) => (
            <div key={p.name} className="flex h-20 items-center justify-center rounded-xl border border-neutral-light bg-white p-4 grayscale transition-all hover:grayscale-0">
              <Image src={p.logo} alt={p.name} width={120} height={50} className="h-auto w-full object-contain" />
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm font-semibold text-neutral-dark">We accept:</span>
          {paymentMethods.map((m) => (
            <Badge key={m} tone="neutral">{m}</Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
