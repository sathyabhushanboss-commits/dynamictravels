// JSON-LD for the local landing pages: a Service linked to the ONE business
// entity defined in app/layout.js (by its @id), plus a BreadcrumbList.
// No ratings or reviews on purpose.

import { SITE_URL } from './site';
import { breadcrumbLd } from './seo';

export const BUSINESS_ID = `${SITE_URL}/#business`;

const place = (name) => ({ '@type': 'Place', name, containedInPlace: { '@type': 'City', name: 'Bengaluru' } });

export function localServiceLd({ path, name, serviceType, description, areas, crumb }) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name,
      serviceType,
      description,
      url: `${SITE_URL}${path}`,
      provider: { '@id': BUSINESS_ID },
      areaServed: areas.map(place),
    },
    breadcrumbLd([{ name: crumb, path }]),
  ];
}
