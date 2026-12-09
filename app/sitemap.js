import { SITE_URL } from '@/lib/site';
import { POSTS } from '@/lib/blog';

// Generates /sitemap.xml — submit this URL in Google Search Console.
// Every public, indexable page on https://www.dynamictravelss.com.
// Left out on purpose: /admin, /api, /booking, /select-cars, /account,
// /login, /my-bookings and /pay (private or transactional).
export const PUBLIC_PAGES = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/fleet', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/tours-and-travels-in-hebbal', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/taxi-service-in-hebbal', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/airport-taxi-from-hebbal', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/areas-we-serve', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/destinations', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/group-booking', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/terms', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/cancellation-policy', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/image-credits', priority: 0.1, changeFrequency: 'yearly' },
];

export default function sitemap() {
  const now = new Date();
  const pages = PUBLIC_PAGES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
  const posts = POSTS.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(`${p.date}T00:00:00Z`),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));
  return [...pages, ...posts];
}
