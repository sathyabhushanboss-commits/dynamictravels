import { SITE, SITE_URL, fullAddress, mapsUrl } from '@/lib/site';
import { POSTS } from '@/lib/blog';

// /llms.txt — a plain markdown map of the site for AI assistants and LLM
// crawlers (llmstxt.org format). Built from the same data as the site, so
// new blog posts appear automatically.

export const dynamic = 'force-static';

const u = (path) => `${SITE_URL}${path}`;

function build() {
  const guides = POSTS.map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.excerpt}`).join('\n');

  return `# ${SITE.name}

> ${SITE.name} is an ISO 9001:2015 certified travel company in Hebbal Kempapura, North Bengaluru, Karnataka. It rents cars, Innova Crysta, Innova Hycross, Force Urbania vans, Tempo Travellers, mini buses and coaches with drivers for airport transfers to Kempegowda International Airport, local city travel, outstation round trips, tour packages and group travel. Fares are shown online before booking, and customers can pay after the ride, pay a 25% advance, or pay in full.

## Services

- [Book online (airport, local or outstation)](${u('/')}): Live fare calculator and booking form
- [Airport taxi from Hebbal](${u('/airport-taxi-from-hebbal')}): Pickups and drops between Hebbal / North Bengaluru and Kempegowda International Airport
- [Group travel](${u('/group-booking')}): Force Urbania, Tempo Traveller, mini bus and coach hire for weddings, pilgrimages and corporate events

## Local pages

- [Tours and travels in Hebbal](${u('/tours-and-travels-in-hebbal')}): Outstation trips, tour packages and group travel from Hebbal
- [Taxi service in Hebbal](${u('/taxi-service-in-hebbal')}): Local, one-way and round-trip cabs from Hebbal
- [Airport taxi from Hebbal](${u('/airport-taxi-from-hebbal')}): Hebbal to Kempegowda International Airport
- [Areas we serve](${u('/areas-we-serve')}): Bengaluru areas covered, North Bengaluru first

## Fleet

- [Full fleet with live fares](${u('/fleet')})
- [Sedan](${u('/fleet#sedan')}): Swift Dzire, Etios or similar, 4 seats
- [Innova Crysta](${u('/fleet#innova-crysta')}): 7 seats
- [Innova Hycross](${u('/fleet#innova-hycross')}): Hybrid, 7 seats
- [Force Urbania](${u('/fleet#urbania')}): 9 to 17 seat luxury van
- [Tempo Traveller](${u('/fleet#tempo-traveller')}): 12 seats, AC and non-AC
- [Mini bus and coach](${u('/fleet#bus')}): 21 and 50 seats, on enquiry

## Destinations

- [Destinations from Bengaluru](${u('/destinations')}): Mysore, Coorg, Ooty, Chikmagalur, Wayanad, Hampi, Munnar, Pondicherry, Tirupati and more

## Blog guides

${guides}

## Contact

- [Contact page](${u('/contact')})
- Phone and WhatsApp: ${SITE.phoneDisplay}
- Address: ${SITE.name}, ${fullAddress}
- [Google Maps listing](${mapsUrl})
- [About ${SITE.name}](${u('/about')})

## Policies

- [Terms and conditions](${u('/terms')})
- [Cancellation policy](${u('/cancellation-policy')})
- [Privacy policy](${u('/privacy')})
`;
}

export function GET() {
  return new Response(build(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
