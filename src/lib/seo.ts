import type { Metadata } from 'next';

export const SITE = {
  name: 'SmileCare Dental Center',
  tagline: 'Where Science Meets Your Smile',
  url: 'https://smilecare.pk',
  phone: '+92-300-0000000',
  email: 'info@smilecare.pk',
  address: 'Lahore, Pakistan',
  ogImage: 'https://picsum.photos/seed/smilecare-og/1200/630',
};

interface PageMetaInput {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

export function pageMetadata({
  title,
  description,
  path = '',
  image,
}: PageMetaInput): Metadata {
  const url = `${SITE.url}${path}`;
  const ogImage = image || SITE.ogImage;
  return {
    title: `${title} | ${SITE.name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      images: [{ url: ogImage, width: 1200, height: 630 }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: SITE.name,
    description: SITE.tagline,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lahore',
      addressCountry: 'PK',
    },
    image: SITE.ogImage,
    priceRange: '$$',
    openingHours: 'Mo-Sa 09:00-19:00',
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.url}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function doctorSchema(d: {
  name: string;
  specialty: string;
  image: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: d.name,
    medicalSpecialty: d.specialty,
    image: d.image,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lahore',
      addressCountry: 'PK',
    },
  };
}

export function serviceSchema(s: { name: string; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: s.name,
    description: s.description,
    provider: { '@type': 'MedicalBusiness', name: SITE.name },
  };
}
