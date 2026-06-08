import { generalFaqs } from '@/data/faqs';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';

export function FaqPreview() {
  return (
    <section className="py-20">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about visiting SmileCare."
            center={false}
          />
          <Button href="/contact" className="mt-6">Still have questions?</Button>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={generalFaqs.slice(0, 8)} />
        </div>
      </div>
    </section>
  );
}
