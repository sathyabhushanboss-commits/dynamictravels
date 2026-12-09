// Page metadata helper: every indexable page gets its OWN self-referencing
// canonical, og:url and Twitter card on https://www.dynamictravelss.com,
// instead of inheriting the homepage's from the root layout.
//
// `title` is the page part only; the root layout's template adds
// " | Dynamic Travels". Keep it to ~41 characters so the full title stays
// within 60. Pass { absolute: '…' } to bypass the template.

import { SITE, SITE_URL } from './site';

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Dynamic Travels Force Urbania, Innova Crysta and Hycross fleet',
};

const fullTitle = (title) =>
  typeof title === 'object' && title?.absolute ? title.absolute : `${title} | ${SITE.name}`;

export function pageMeta({ title, description, path, image, type = 'website', noindex = false, extra = {} }) {
  const canonical = path || '/';
  const og = image ? (typeof image === 'string' ? { url: image } : image) : DEFAULT_OG_IMAGE;
  const socialTitle = fullTitle(title);
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type,
      locale: 'en_IN',
      siteName: SITE.name,
      url: canonical,
      title: socialTitle,
      description,
      images: [og],
      ...(extra.openGraph || {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [og.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    ...Object.fromEntries(Object.entries(extra).filter(([k]) => k !== 'openGraph')),
  };
}

export const absUrl = (path = '/') => `${SITE_URL}${path === '/' ? '' : path}`;

// BreadcrumbList JSON-LD for a page: crumbs = [{ name, path }], Home is added.
export function breadcrumbLd(crumbs) {
  const all = [{ name: 'Home', path: '/' }, ...crumbs];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absUrl(c.path),
    })),
  };
}
