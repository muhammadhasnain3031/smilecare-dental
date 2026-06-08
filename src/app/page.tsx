import { Hero } from '@/components/sections/Hero';
import { Stats } from '@/components/sections/Stats';
import { ServicesPreview } from '@/components/sections/ServicesPreview';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { DoctorsPreview } from '@/components/sections/DoctorsPreview';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { Testimonials } from '@/components/sections/Testimonials';
import { Insurance } from '@/components/sections/Insurance';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { FaqPreview } from '@/components/sections/FaqPreview';
import { AppointmentCTA } from '@/components/sections/AppointmentCTA';
import { Newsletter } from '@/components/sections/Newsletter';
import { MapSection } from '@/components/sections/MapSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesPreview />
      <WhyChooseUs />
      <DoctorsPreview />
      <BeforeAfter />
      <Testimonials />
      <Insurance />
      <BlogPreview />
      <FaqPreview />
      <AppointmentCTA />
      <Newsletter />
      <MapSection />
    </>
  );
}
