import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Space_Mono } from 'next/font/google';
import '@/styles/globals.css';
import { TopBar } from '@/components/layout/TopBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { EmergencyBanner } from '@/components/widgets/EmergencyBanner';
import { FloatingWhatsApp } from '@/components/widgets/FloatingWhatsApp';
import { CookieConsent } from '@/components/widgets/CookieConsent';
import { LiveChatWidget } from '@/components/widgets/LiveChatWidget';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { MobileBookBar } from '@/components/widgets/MobileBookBar';
import { Toast } from '@/components/ui/Toast';
import { SITE, organizationSchema } from '@/lib/seo';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});
const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-dm-mono',
  weight: ['400', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    'SmileCare Dental Center in Lahore offers world-class dental care across 17 specialties: implants, orthodontics, cosmetic dentistry, root canals, and more. Book your appointment today.',
  keywords: ['dentist Lahore', 'dental clinic', 'dental implants', 'braces', 'root canal', 'teeth whitening'],
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: 'World-class dental care in Lahore across 17 specialties.',
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630 }],
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} ${spaceMono.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
        <EmergencyBanner />
        <TopBar />
        <Navbar />
        <main className="pb-14 lg:pb-0">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <ScrollToTop />
        <LiveChatWidget />
        <CookieConsent />
        <MobileBookBar />
        <Toast />
      </body>
    </html>
  );
}
