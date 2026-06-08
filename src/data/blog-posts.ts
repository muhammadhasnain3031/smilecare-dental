import type { BlogPost } from '@/types/blog';

const sampleContent = `
## Introduction

Your oral health is a window into your overall wellbeing. Taking small, consistent steps every day can prevent the most common dental problems and keep your smile bright for life.

## Why It Matters

Good dental habits do more than protect your teeth — they support heart health, digestion, and confidence. Neglecting oral care can lead to cavities, gum disease, and costly treatments down the road.

## Practical Tips

- Brush twice daily for two full minutes with fluoride toothpaste.
- Floss once a day to clean between teeth where brushes cannot reach.
- Limit sugary snacks and drinks that feed harmful bacteria.
- Stay hydrated to support healthy saliva production.
- Visit your dentist every six months for a professional checkup.

## When to See a Specialist

If you notice bleeding gums, persistent sensitivity, or any unusual changes, do not wait. Early intervention is always easier, faster, and more affordable than treating advanced problems.

## Conclusion

Consistency is the secret to a healthy smile. Pair a solid home routine with regular professional care, and your teeth will thank you for decades to come.
`;

export const blogPosts: BlogPost[] = [
  {
    slug: 'daily-habits-for-a-healthy-smile',
    title: '7 Daily Habits for a Healthier, Brighter Smile',
    excerpt: 'Small, consistent routines make the biggest difference. Discover the daily habits that keep your teeth strong and your smile radiant.',
    content: sampleContent,
    category: 'Oral Health Tips',
    author: 'Dr. Ayesha Khan',
    authorImage: 'https://picsum.photos/seed/doctor-ayesha/100/100',
    date: '2024-05-20',
    readTime: 5,
    image: 'https://picsum.photos/seed/blog-habits/1200/700',
  },
  {
    slug: 'is-invisalign-right-for-you',
    title: 'Is Invisalign Right for You? A Complete Guide',
    excerpt: 'Clear aligners have transformed orthodontics. Learn how Invisalign works, who it suits, and what to expect during treatment.',
    content: sampleContent,
    category: 'Orthodontics',
    author: 'Dr. Sara Malik',
    authorImage: 'https://picsum.photos/seed/doctor-sara/100/100',
    date: '2024-05-10',
    readTime: 7,
    image: 'https://picsum.photos/seed/blog-invisalign/1200/700',
  },
  {
    slug: 'dental-implants-explained',
    title: 'Dental Implants Explained: The Permanent Solution',
    excerpt: 'Missing teeth? Dental implants offer a natural-looking, permanent replacement. Here is everything you need to know.',
    content: sampleContent,
    category: 'Implants',
    author: 'Dr. Omar Farooq',
    authorImage: 'https://picsum.photos/seed/doctor-omar/100/100',
    date: '2024-04-28',
    readTime: 8,
    image: 'https://picsum.photos/seed/blog-implants/1200/700',
  },
  {
    slug: 'caring-for-your-childs-teeth',
    title: 'Caring for Your Child\u2019s Teeth: A Parent\u2019s Guide',
    excerpt: 'Healthy habits start young. Learn how to protect your child\u2019s teeth and make dental visits a positive experience.',
    content: sampleContent,
    category: 'Kids Dental',
    author: 'Dr. Hina Shah',
    authorImage: 'https://picsum.photos/seed/doctor-hina/100/100',
    date: '2024-04-15',
    readTime: 6,
    image: 'https://picsum.photos/seed/blog-kids/1200/700',
  },
  {
    slug: 'teeth-whitening-myths-and-facts',
    title: 'Teeth Whitening: Myths vs. Facts',
    excerpt: 'Separate fact from fiction. We bust the most common teeth whitening myths and reveal what really works.',
    content: sampleContent,
    category: 'Cosmetic',
    author: 'Dr. Sara Malik',
    authorImage: 'https://picsum.photos/seed/doctor-sara/100/100',
    date: '2024-04-02',
    readTime: 5,
    image: 'https://picsum.photos/seed/blog-whitening/1200/700',
  },
  {
    slug: 'understanding-gum-disease',
    title: 'Understanding Gum Disease and How to Prevent It',
    excerpt: 'Gum disease is common but preventable. Recognize the warning signs and learn how to keep your gums healthy.',
    content: sampleContent,
    category: 'General Dental',
    author: 'Dr. Kamran Ali',
    authorImage: 'https://picsum.photos/seed/doctor-kamran/100/100',
    date: '2024-03-20',
    readTime: 6,
    image: 'https://picsum.photos/seed/blog-gums/1200/700',
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export const blogCategories = [
  'All',
  'General Dental',
  'Cosmetic',
  'Kids Dental',
  'Orthodontics',
  'Implants',
  'Oral Health Tips',
] as const;
