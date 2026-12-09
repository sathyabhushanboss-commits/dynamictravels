// Shared layout for the local landing pages (/tours-and-travels-in-hebbal,
// /taxi-service-in-hebbal, /airport-taxi-from-hebbal). Server component:
// all content is passed in by each page, so every page stays unique; this
// only keeps the design consistent with the rest of the site.

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CalendarCheck, MapPin, Navigation, Phone, Users } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { WhatsAppIcon } from '@/components/FloatingContact';
import { SITE, telLink, waLink, mapsUrl, directionsUrl, fullAddress } from '@/lib/site';

function Section({ id, eyebrow, title, intro, children, tone = 'cream' }) {
  return (
    <section id={id} className={`${tone === 'white' ? 'bg-white' : 'bg-cream'} scroll-mt-24 py-14 sm:py-20`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-dark">{eyebrow}</p>}
        <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">{title}</h2>
        {intro && <p className="mt-3 max-w-3xl text-[15px] leading-7 text-ink-soft">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

function FareTable({ rows }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map((r) => (
        <div key={r.id} className="flex flex-col rounded-[24px] border border-cream-line bg-white p-5 shadow-soft">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-ink">{r.name}</h3>
            {r.seats ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sky-soft px-2.5 py-1 text-xs font-bold text-sky-deep">
                <Users size={12} /> {r.seats} seats
              </span>
            ) : null}
          </div>
          <p className="mt-3 text-sm font-semibold leading-6 text-ink">{r.fare}</p>
          {r.note && <p className="mt-1 text-xs leading-5 text-ink-mute">{r.note}</p>}
        </div>
      ))}
    </div>
  );
}

export default function LocalPage({ page, schema }) {
  const {
    path, crumb, eyebrow, h1, answer, book, waText, image, highlights = [],
    fareSections = [], localSections = [], routes, faqs = [], related = [],
  } = page;

  return (
    <main className="min-h-screen bg-cream">
      <Header />
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      {/* Hero: direct answer + call / WhatsApp / book above the fold */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-white/60">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-white/85">{crumb}</span>
            </nav>
            <p className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
              <MapPin size={13} /> {eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">{h1}</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">{answer}</p>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3">
              <a href={telLink} className="inline-flex items-center justify-center gap-2 rounded-full bg-sky px-4 py-3.5 text-sm font-bold text-white transition hover:bg-sky-deep sm:px-6 sm:text-base">
                <Phone size={17} /> Call
              </a>
              <a href={waLink(waText)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#1ebe5a] sm:px-6 sm:text-base">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </a>
              <Link href={book.href} className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-3.5 text-sm font-bold text-white shadow-brand transition hover:bg-brand-dark sm:px-6 sm:text-base">
                <CalendarCheck size={17} /> {book.label}
              </Link>
            </div>
            <p className="mt-4 text-xs leading-5 text-white/60">
              {SITE.name} · {fullAddress} · <a href={telLink} className="underline underline-offset-2 hover:text-white">{SITE.phoneDisplay}</a>
            </p>
          </div>

          {image && (
            <div className="relative hidden aspect-[16/10] overflow-hidden rounded-[28px] shadow-lift lg:block">
              <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 480px, 1px" className="object-cover" />
            </div>
          )}
        </div>

        {highlights.length > 0 && (
          <div className="relative border-t border-white/10">
            <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-5 py-4 text-sm text-white/75 sm:px-8">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-light" /> {h}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Vehicles & fares (live rate card) */}
      {fareSections.map((fs, i) => (
        <Section key={fs.title} id={i === 0 ? 'fares' : undefined} eyebrow={i === 0 ? 'Vehicles & fares' : undefined} title={fs.title} intro={fs.intro} tone={i % 2 ? 'white' : 'cream'}>
          <FareTable rows={fs.rows} />
          {fs.footnote && <p className="mt-5 text-xs leading-5 text-ink-mute">{fs.footnote}</p>}
        </Section>
      ))}

      {/* Local details */}
      {localSections.map((ls, i) => (
        <Section key={ls.title} eyebrow={ls.eyebrow} title={ls.title} intro={ls.intro} tone={(fareSections.length + i) % 2 ? 'white' : 'cream'}>
          {ls.paragraphs?.map((p) => (
            <p key={p.slice(0, 40)} className="mb-4 max-w-3xl text-[15px] leading-7 text-ink-soft">{p}</p>
          ))}
          {ls.list && (
            <ul className="grid gap-3 sm:grid-cols-2">
              {ls.list.map((item) => (
                <li key={item.title} className="rounded-[20px] border border-cream-line bg-white p-4">
                  <p className="font-display font-bold text-ink">{item.title}</p>
                  <p className="mt-1 text-sm leading-6 text-ink-soft">{item.text}</p>
                </li>
              ))}
            </ul>
          )}
        </Section>
      ))}

      {routes?.length ? (
        <Section eyebrow="Common routes" title={page.routesTitle} tone="white">
          <div className="flex flex-wrap gap-3">
            {routes.map((r) => (
              <Link key={r.label} href={r.href} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white">
                {r.label} <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      {/* FAQs */}
      {faqs.length > 0 && (
        <Section eyebrow="FAQs" title="Questions we are often asked" tone="cream">
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-[20px] border border-cream-line bg-white p-5 open:shadow-soft">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display font-bold text-ink">
                  {f.q}
                  <span className="mt-0.5 text-brand transition group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-[15px] leading-7 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>
      )}

      {/* Visit / contact */}
      <Section eyebrow="Find us" title={`Visit ${SITE.name} in Hebbal Kempapura`} tone="white">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <address className="rounded-[24px] border border-cream-line bg-cream p-6 not-italic">
            <p className="font-display text-lg font-bold text-ink">{SITE.name}</p>
            <p className="mt-2 text-[15px] leading-7 text-ink-soft">{fullAddress}</p>
            <p className="mt-1 text-sm text-ink-mute">Landmark: near Muthoot Finance on Dasarahalli Main Road. Call before visiting; most bookings are made online or by phone.</p>
            <p className="mt-2 text-[15px]">
              <a href={telLink} className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">{SITE.phoneDisplay}</a>
              <span className="text-ink-mute"> (call or WhatsApp)</span>
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white hover:bg-brand">
                <MapPin size={15} /> View on Google Maps
              </a>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-bold text-ink hover:bg-ink hover:text-white">
                <Navigation size={15} /> Get directions
              </a>
            </div>
          </address>
          {related.length > 0 && (
            <div className="rounded-[24px] border border-cream-line bg-cream p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-mute">Also useful</p>
              <ul className="mt-3 space-y-3">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="group flex items-start gap-2 text-[15px] font-semibold text-ink hover:text-brand-dark">
                      <ArrowRight size={16} className="mt-1 shrink-0 text-brand transition group-hover:translate-x-0.5" />
                      <span>
                        {r.label}
                        {r.text && <span className="block text-sm font-normal text-ink-soft">{r.text}</span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>
      <Footer />
    </main>
  );
}
