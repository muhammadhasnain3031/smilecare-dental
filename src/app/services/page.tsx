import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { AppointmentCTA } from '@/components/sections/AppointmentCTA';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Our Dental Services',
  description: 'Explore all 17 dental specialties at SmileCare Dental Center, from general dentistry and implants to orthodontics and cosmetic care.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Dental Services"
        subtitle="17 specialties under one roof — comprehensive care for every smile."
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Services' }]}
      />
      <ServicesGrid />
      <AppointmentCTA />
    </>
  );
}
