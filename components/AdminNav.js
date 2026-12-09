'use client';

import { usePathname } from 'next/navigation';
import LogoutButton from './LogoutButton';
import IndexNowButton from './IndexNowButton';

const TABS = [
  { href: '/admin/dashboard', label: 'Bookings' },
  { href: '/admin/leads', label: 'Leads' },
  { href: '/admin/payments', label: 'Payment Links' },
  { href: '/admin/rates', label: 'Rates & Fleet' },
  { href: '/admin/admins', label: 'Admins' },
];

export default function AdminNav() {
  const pathname = usePathname();
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div className="flex gap-1 rounded-full bg-mist p-1">
        {TABS.map((t) => (
          <a
            key={t.href}
            href={t.href}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              pathname === t.href ? 'bg-route-teal text-white' : 'text-asphalt/60 hover:text-asphalt'
            }`}
          >
            {t.label}
          </a>
        ))}
      </div>
      <div className="flex items-start gap-3">
        <IndexNowButton />
        <LogoutButton />
      </div>
    </div>
  );
}
