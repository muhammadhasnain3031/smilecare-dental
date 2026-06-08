'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import { services } from '@/data/services';
import { ServiceIcon } from '@/components/ui/DentalIcons';
import { Button } from '@/components/ui/Button';
import { MobileMenu } from './MobileMenu';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services', mega: true },
  { name: 'Doctors', href: '/doctors' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

function ToothLogo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="SmileCare home">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
        <ServiceIcon name="tooth" width={22} height={22} />
      </span>
      <span className="leading-none">
        <span className="block font-serif text-lg font-bold text-neutral-dark">SmileCare</span>
        <span className="block font-mono text-[10px] uppercase tracking-widest text-accent">Dental Center</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300',
          scrolled ? 'border-b border-neutral-light bg-white/85 backdrop-blur-lg shadow-sm' : 'bg-white'
        )}
      >
        <nav className="container-x flex h-16 items-center justify-between lg:h-20">
          <ToothLogo />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              if (link.mega) {
                return (
                  <li
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        'flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold font-sans transition-colors',
                        active ? 'text-primary' : 'text-neutral-mid hover:text-primary'
                      )}
                    >
                      {link.name}
                      <ChevronDown size={15} className={cn('transition-transform', megaOpen && 'rotate-180')} />
                    </Link>
                    {megaOpen && <MegaMenu onNavigate={() => setMegaOpen(false)} />}
                  </li>
                );
              }
              return (
                <li key={link.name} className="relative">
                  <Link
                    href={link.href}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-sm font-semibold font-sans transition-colors',
                      active ? 'text-primary' : 'text-neutral-mid hover:text-primary'
                    )}
                  >
                    {link.name}
                    {active && (
                      <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <Button href="/appointments" size="md">Book Appointment</Button>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="rounded-lg p-2 text-neutral-dark lg:hidden focus-ring"
          >
            <Menu size={26} />
          </button>
        </nav>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} navLinks={navLinks} />
    </>
  );
}

function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="absolute left-1/2 top-full w-[min(90vw,900px)] -translate-x-1/2 pt-3">
      <div className="rounded-2xl border border-neutral-light bg-white p-6 shadow-2xl">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="grid grid-cols-1 gap-1 md:col-span-3 md:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                onClick={onNavigate}
                className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-accent-light"
              >
                <span className="mt-0.5 text-accent group-hover:text-primary">
                  <ServiceIcon name={s.icon} width={20} height={20} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-neutral-dark">{s.name}</span>
                  <span className="block text-xs text-neutral-mid line-clamp-1">{s.shortDesc}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-5 text-white">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent-light">Need Help?</p>
              <p className="mt-2 font-serif text-lg font-bold leading-snug">Book your free consultation today</p>
            </div>
            <Button href="/appointments" variant="danger" size="sm" className="mt-4 w-full">
              Book Appointment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
