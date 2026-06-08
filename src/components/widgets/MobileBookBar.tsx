import Link from 'next/link';
import { Calendar, Phone } from 'lucide-react';
import { SITE } from '@/lib/seo';

export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex border-t border-neutral-light bg-white/95 backdrop-blur lg:hidden">
      <a href={`tel:${SITE.phone}`} className="flex flex-1 items-center justify-center gap-2 py-3 text-sm font-semibold text-primary">
        <Phone size={18} /> Call
      </a>
      <Link href="/appointments" className="flex flex-[2] items-center justify-center gap-2 bg-primary py-3 text-sm font-semibold text-white">
        <Calendar size={18} /> Book Appointment
      </Link>
    </div>
  );
}
