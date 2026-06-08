export type BlogCategory =
  | 'General Dental'
  | 'Cosmetic'
  | 'Kids Dental'
  | 'Orthodontics'
  | 'Implants'
  | 'Oral Health Tips';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  author: string;
  authorImage: string;
  date: string;
  readTime: number;
  image: string;
}
