# SmileCare Dental Center

A complete, production-ready dental clinic website built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

> _Where Science Meets Your Smile_ — Lahore, Pakistan

## Features

- 🦷 **17 dental specialty pages** (statically generated) with pricing tiers, treatment process, benefits, and FAQs
- 👨‍⚕️ **6 doctor profiles** with education timelines, reviews, and availability
- 📅 **3-step appointment booking** with React Hook Form + Zod validation and a working API route
- 📝 **Blog** with category filtering and dynamic article pages
- 🖼️ **Filterable gallery** with lightbox
- 💬 Floating WhatsApp, live chat widget, cookie consent, after-hours emergency banner
- 📱 Fully responsive, mobile-first, with a sticky mobile "Book Appointment" bar
- 🔍 SEO: per-page metadata, Open Graph, JSON-LD (Organization, Physician, MedicalProcedure, FAQ), `sitemap.xml`, `robots.txt`
- ♿ Accessible: semantic HTML, ARIA labels, keyboard-friendly, focus rings
- 🎨 Custom design system with hand-drawn SVG dental icons (no icon-font bloat)

## Tech Stack

- Next.js 14 · React 18 · TypeScript
- Tailwind CSS + @tailwindcss/typography
- Framer Motion · Radix UI · React Hook Form · Zod
- lucide-react · react-hot-toast

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                 # App Router pages + API routes
│   ├── api/             # /appointment and /contact route handlers
│   ├── services/[slug]/ # 17 dynamic service pages
│   ├── doctors/[slug]/  # dynamic doctor profiles
│   ├── blog/[slug]/     # dynamic blog posts
│   └── ...              # about, contact, gallery, emergency, etc.
├── components/
│   ├── layout/          # TopBar, Navbar (mega-menu), MobileMenu, Footer
│   ├── sections/        # Homepage + reusable sections
│   ├── ui/              # Button, Card, Accordion, Modal, icons, etc.
│   ├── forms/           # AppointmentForm, ContactForm, NewsletterForm
│   └── widgets/         # WhatsApp, LiveChat, CookieConsent, etc.
├── data/                # services, doctors, testimonials, blog, faqs, insurance
├── hooks/               # useScrollReveal, useCounterAnimation
├── lib/                 # utils, seo helpers
├── types/               # TypeScript interfaces
└── styles/              # globals.css + design tokens
```

## Notes

- Placeholder images use `picsum.photos` — swap with your real assets in `next.config.mjs` and the data files.
- The appointment/contact API routes validate input and return a booking ID; wire them to your DB / email / SMS provider for production.
- Update clinic details (phone, email, address) in `src/lib/seo.ts`.

---

Built as a complete reference implementation. © SmileCare Dental Center.
