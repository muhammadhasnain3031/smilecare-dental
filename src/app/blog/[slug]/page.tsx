import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, ArrowLeft } from 'lucide-react';
import { blogPosts, getBlogPost } from '@/data/blog-posts';
import { PageHero } from '@/components/sections/PageHero';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

function renderMarkdown(content: string) {
  const lines = content.trim().split('\n');
  const out: JSX.Element[] = [];
  let list: string[] = [];

  const flush = (key: number) => {
    if (list.length) {
      out.push(
        <ul key={`ul-${key}`} className="my-4 space-y-2 pl-5">
          {list.map((item, i) => (
            <li key={i} className="list-disc text-neutral-mid">{item.replace(/^-\s*/, '')}</li>
          ))}
        </ul>
      );
      list = [];
    }
  };

  lines.forEach((line, i) => {
    const t = line.trim();
    if (t.startsWith('## ')) {
      flush(i);
      out.push(<h2 key={i} className="mt-8 text-2xl font-bold text-neutral-dark">{t.replace('## ', '')}</h2>);
    } else if (t.startsWith('- ')) {
      list.push(t);
    } else if (t) {
      flush(i);
      out.push(<p key={i} className="mt-4 text-neutral-mid">{t}</p>);
    }
  });
  flush(lines.length);
  return out;
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={post.title}
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }, { name: post.category }]}
      />
      <article className="py-16">
        <div className="container-x max-w-3xl">
          <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-mid">
            <Badge tone="primary">{post.category}</Badge>
            <span className="flex items-center gap-2">
              <span className="relative h-7 w-7 overflow-hidden rounded-full">
                <Image src={post.authorImage} alt={post.author} fill className="object-cover" sizes="28px" />
              </span>
              {post.author}
            </span>
            <span>{formatDate(post.date)}</span>
            <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime} min read</span>
          </div>

          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl shadow-lg">
            <Image src={post.image} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" priority />
          </div>

          <div className="prose prose-lg mt-8 max-w-none">{renderMarkdown(post.content)}</div>

          <Link href="/blog" className="mt-10 inline-flex items-center gap-2 font-semibold text-primary">
            <ArrowLeft size={16} /> Back to all articles
          </Link>
        </div>
      </article>

      <section className="bg-neutral-light py-16">
        <div className="container-x">
          <h2 className="mb-8 text-2xl font-bold">Related Articles</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold leading-snug text-neutral-dark group-hover:text-primary">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
