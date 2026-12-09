import Link from 'next/link';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { pageMeta, breadcrumbLd } from '@/lib/seo';
import { AREA_GROUPS, ALL_AREAS } from '@/lib/areas';
import { SITE, telLink, fullAddress, mapsUrl } from '@/lib/site';

const PATH = '/areas-we-serve';
const DESCRIPTION =
  'Areas Dynamic Travels serves across Bengaluru, starting with Hebbal, Kempapura, Jakkur, Yelahanka and Manyata Tech Park: airport, local and outstation cabs.';

export const metadata = pageMeta({
  title: 'Areas We Serve in Bengaluru',
  description: DESCRIPTION,
  path: PATH,
});

const HEBBAL_LINKS = [
  { href: '/tours-and-travels-in-hebbal', label: 'Tours and travels in Hebbal', text: 'Outstation trips, tour packages and group travel' },
  { href: '/taxi-service-in-hebbal', label: 'Taxi service in Hebbal', text: 'Hourly city packages, one-way drops and round trips' },
  { href: '/airport-taxi-from-hebbal', label: 'Airport taxi from Hebbal', text: 'Fixed fares to Kempegowda International Airport' },
];

export default function AreasWeServePage() {
  return (
    <main className="min-h-screen bg-cream">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: 'Areas We Serve', path: PATH }])) }} />

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white/85">Areas We Serve</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-5xl">Areas We Serve in Bengaluru</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
            {SITE.name} is based in Hebbal Kempapura, North Bengaluru, and picks up from {ALL_AREAS.length} areas across the city for
            airport transfers, local hourly packages, outstation trips and group travel. North Bengaluru is closest to our office and to
            Kempegowda International Airport, so it is listed first.
          </p>
          <a href={telLink} className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky px-6 py-3.5 font-bold text-white hover:bg-sky-deep">
            <Phone size={17} /> {SITE.phoneDisplay}
          </a>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8">
          {AREA_GROUPS.map((g) => (
            <div key={g.id} id={g.id} className={`scroll-mt-24 rounded-[28px] border bg-white p-6 shadow-soft sm:p-8 ${g.id === 'north' ? 'border-brand/40' : 'border-cream-line'}`}>
              <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold text-ink">
                <MapPin size={20} className="text-brand" /> {g.name}
              </h2>
              {g.note && <p className="mt-2 text-[15px] leading-7 text-ink-soft">{g.note}</p>}
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.areas.map((a) => (
                  <li key={a} className="rounded-full bg-cream px-3.5 py-1.5 text-sm font-medium text-ink/80">{a}</li>
                ))}
              </ul>
              {g.id === 'north' && (
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {HEBBAL_LINKS.map((l) => (
                    <Link key={l.href} href={l.href} className="group rounded-[20px] border border-cream-line bg-cream p-4 transition hover:border-brand/40 hover:bg-white">
                      <p className="flex items-center gap-1.5 font-display font-bold text-ink group-hover:text-brand-dark">
                        {l.label} <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
                      </p>
                      <p className="mt-1 text-sm leading-6 text-ink-soft">{l.text}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="rounded-[28px] bg-ink p-6 text-white sm:p-8">
            <h2 className="font-display text-2xl font-extrabold">Beyond Bengaluru</h2>
            <p className="mt-2 max-w-3xl text-[15px] leading-7 text-white/75">
              Outstation round trips and tours run across Karnataka, Tamil Nadu, Kerala and Goa. See our{' '}
              <Link href="/destinations" className="font-semibold text-white underline underline-offset-4">destinations from Bengaluru</Link> and{' '}
              <Link href="/blog" className="font-semibold text-white underline underline-offset-4">travel guides</Link>.
            </p>
            <p className="mt-4 text-sm text-white/65">
              {SITE.name} · {fullAddress} ·{' '}
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">Google Maps</a>
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
