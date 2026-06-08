import Image from 'next/image';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import { blogPosts } from '@/data/blog-posts';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';

export function BlogPreview() {
  const featured = blogPosts.slice(0, 3);
  return (
    <section className="bg-neutral-light py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="From Our Blog"
          title="Dental Tips & Insights"
          subtitle="Stay informed with expert advice from our dental specialists."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl border border-neutral-light bg-white transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                <Badge tone="primary" className="absolute left-3 top-3 bg-white/90">{p.category}</Badge>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-neutral-mid">
                  <span>{formatDate(p.date)}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {p.readTime} min read</span>
                </div>
                <h3 className="mt-2 text-lg font-bold leading-snug text-neutral-dark group-hover:text-primary">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-neutral-mid">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/blog" variant="outline" size="lg">Read All Articles</Button>
        </div>
      </div>
    </section>
  );
}
