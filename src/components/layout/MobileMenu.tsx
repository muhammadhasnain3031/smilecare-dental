'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { services } from '@/data/services';
import { Button } from '@/components/ui/Button';
import { SITE } from '@/lib/seo';

interface NavLink {
  name: string;
  href: string;
  mega?: boolean;
}

export function MobileMenu({
  open,
  onClose,
  navLinks,
}: {
  open: boolean;
  onClose: () => void;
  navLinks: NavLink[];
}) {
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-neutral-light px-4 py-4">
            <span className="font-serif text-lg font-bold text-neutral-dark">SmileCare</span>
            <button onClick={onClose} aria-label="Close menu" className="rounded-lg p-2 focus-ring">
              <X size={26} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-6">
            <ul className="space-y-1">
              {navLinks.map((link) =>
                link.mega ? (
                  <li key={link.name}>
                    <button
                      onClick={() => setServicesOpen((v) => !v)}
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-lg font-semibold text-neutral-dark"
                    >
                      Services
                      <ChevronRight size={18} className={servicesOpen ? 'rotate-90 transition' : 'transition'} />
                    </button>
                    {servicesOpen && (
                      <ul className="ml-3 space-y-0.5 border-l-2 border-accent-light pl-3">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              onClick={onClose}
                              className="block rounded-lg px-3 py-2 text-sm text-neutral-mid hover:bg-accent-light"
                            >
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="block rounded-xl px-4 py-3 text-lg font-semibold text-neutral-dark hover:bg-accent-light"
                    >
                      {link.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="border-t border-neutral-light p-4">
            <Button href="/appointments" className="w-full" size="lg">
              Book Appointment
            </Button>
            <a
              href={`tel:${SITE.phone}`}
              className="mt-3 block text-center text-sm font-semibold text-primary"
            >
              Call {SITE.phone}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
