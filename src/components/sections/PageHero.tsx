import { Breadcrumb } from '@/components/ui/Breadcrumb';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb: { name: string; href?: string }[];
}

export function PageHero({ title, subtitle, breadcrumb }: PageHeroProps) {
  return (
    <section className="gradient-mesh border-b border-neutral-light">
      <div className="container-x py-12 sm:py-16">
        <Breadcrumb items={breadcrumb} />
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-neutral-mid">{subtitle}</p>}
      </div>
    </section>
  );
}
