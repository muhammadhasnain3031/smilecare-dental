import type { MetadataRoute } from 'next';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { blogPosts } from '@/data/blog-posts';
import { SITE } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/about', '/services', '/doctors', '/appointments', '/blog', '/gallery', '/contact', '/emergency', '/patient-info', '/testimonials'];
  const now = new Date();

  const staticEntries = staticRoutes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const serviceEntries = services.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 }));
  const doctorEntries = doctors.map((d) => ({ url: `${SITE.url}/doctors/${d.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 }));
  const blogEntries = blogPosts.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'yearly' as const, priority: 0.5 }));

  return [...staticEntries, ...serviceEntries, ...doctorEntries, ...blogEntries];
}
