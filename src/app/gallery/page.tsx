import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { GalleryGrid } from './GalleryGrid';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Gallery',
  description: 'Take a visual tour of SmileCare Dental Center — our modern clinic, our team, and real patient results.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Our Gallery"
        subtitle="A glimpse inside our clinic, our team, and the smiles we have transformed."
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Gallery' }]}
      />
      <GalleryGrid />
    </>
  );
}
