import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { BlogList } from './BlogList';
import { Newsletter } from '@/components/sections/Newsletter';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Dental Health Blog',
  description: 'Expert dental tips, oral health advice, and the latest insights from the specialists at SmileCare Dental Center.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Dental Health Blog"
        subtitle="Expert advice and insights to help you keep smiling."
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Blog' }]}
      />
      <BlogList />
      <Newsletter />
    </>
  );
}
