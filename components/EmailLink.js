'use client';

// Email link that keeps the address and "mailto:" OUT of the server HTML
// (spam bots scrape plain-text addresses). The server renders a link to
// /contact (works with no JavaScript); after mount it becomes the real
// mailto: link, assembled from parts on the client.
//
// children: a node, or a function (address | null) => node, so a caller can
// show the address once it is available (null before mount).

import { useEffect, useState } from 'react';
import { SITE } from '@/lib/site';

export default function EmailLink({ email = SITE.email, subject, className, children, label = 'Email Dynamic Travels', ...rest }) {
  const [address, setAddress] = useState(null);

  useEffect(() => {
    const [user, domain] = String(email).split('@');
    setAddress([user, domain].join(String.fromCharCode(64)));
  }, [email]);

  const content = typeof children === 'function' ? children(address) : children;

  if (!address) {
    return (
      <a href="/contact" className={className} aria-label={`${label} (contact page)`} {...rest}>
        {content}
      </a>
    );
  }

  const href = `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
  return (
    <a href={href} className={className} aria-label={`${label}: ${address}`} {...rest}>
      {content}
    </a>
  );
}

export const DEFAULT_EMAIL_SUBJECT = 'Booking enquiry — Dynamic Travels';

// Hook form for links whose markup can't be swapped (e.g. motion.a):
// returns { href, address } — "/contact" and null until mounted.
export function useMailHref(subject = DEFAULT_EMAIL_SUBJECT, email = SITE.email) {
  const [address, setAddress] = useState(null);
  useEffect(() => {
    const [user, domain] = String(email).split('@');
    setAddress([user, domain].join(String.fromCharCode(64)));
  }, [email]);
  if (!address) return { href: '/contact', address: null };
  return { href: `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`, address };
}
