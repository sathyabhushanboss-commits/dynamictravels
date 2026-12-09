import LocalPage from '@/components/LocalPage';
import { pageMeta } from '@/lib/seo';
import { localServiceLd } from '@/lib/local-schema';
import { loadRates, outstationRows, enquiryRows, gstLabel } from '@/lib/local-fares';

// Fares come from the live rate card; refresh the page hourly.
export const revalidate = 3600;

const PATH = '/tours-and-travels-in-hebbal';
const DESCRIPTION =
  'Tours and travels in Hebbal, Bengaluru: outstation trips, tour packages and group travel by Innova, Force Urbania and Tempo Traveller with driver.';

export const metadata = pageMeta({
  title: 'Tours and Travels in Hebbal, Bengaluru',
  description: DESCRIPTION,
  path: PATH,
  image: { url: '/images/web/urbania11.webp', alt: 'Force Urbania for group tours from Hebbal' },
});

const book = (drop) =>
  `/?tripType=outstation&pickup=Hebbal${drop ? `&drop=${encodeURIComponent(drop)}` : ''}#book`;

export default async function ToursAndTravelsInHebbal() {
  const rates = await loadRates();
  const gst = gstLabel(rates);

  const page = {
    path: PATH,
    crumb: 'Tours and Travels in Hebbal',
    eyebrow: 'Hebbal Kempapura · North Bengaluru',
    h1: 'Tours and Travels in Hebbal, Bengaluru',
    answer:
      'Dynamic Travels is a tours and travels company based in Hebbal Kempapura, North Bengaluru. We run outstation trips, multi-day tour packages and group travel in Innova, Force Urbania, Tempo Traveller and buses, all with drivers, starting from your door in Hebbal. Get a live fare and book online, or call or WhatsApp us to plan the trip.',
    book: { href: book(), label: 'Book' },
    waText: 'Hello Dynamic Travels, I would like to plan a trip from Hebbal.',
    image: { src: '/images/web/urbania11.webp', alt: 'Force Urbania for group tours from Hebbal' },
    highlights: ['Office in Hebbal Kempapura', 'Sedans to 50-seater buses', 'Live fares before you book', 'Pay after the ride or online'],
    fareSections: [
      {
        title: 'Outstation round trips from Hebbal',
        intro:
          'Round-trip fares are per kilometre, counted from your pickup point in Hebbal and back, with a daily minimum. The table below is our current rate card.',
        rows: outstationRows(rates, [
          'sedan', 'crysta', 'innova_hycross_hybrid', 'tt_non_ac', 'tt_ac',
          'urbania_9_seater', 'urbania_12_seater', 'urbania_16_seater', 'urbania_17_seater', 'urbania_luxury',
        ]),
        footnote: `Plus driver bata per day and ${gst}. Tolls, state permits and parking are extra as applicable. The booking form works out the full fare for your exact route and dates.`,
      },
      {
        title: 'Buses and mini buses for large groups',
        intro: 'For 20 or more people, a mini bus or coach keeps everyone together. These are quoted for each trip because the route and group size change the price.',
        rows: enquiryRows(rates),
        footnote: 'Send your dates, head count and route through the group booking page, WhatsApp or a call, and we will come back with a quote.',
      },
    ],
    localSections: [
      {
        eyebrow: 'Tours & group travel',
        title: 'Trips we plan from Hebbal',
        intro: 'Tell us where you want to go and how many people are travelling. We suggest the vehicle and route and share the fare before you confirm.',
        list: [
          { title: 'Weekend getaways', text: 'Mysore, Coorg, Chikmagalur, Ooty and Wayanad by Innova or sedan, with a driver who stays with you for the whole trip.' },
          { title: 'Pilgrimages', text: 'Tirupati, Dharmasthala and other temple circuits for families and groups, in a Tempo Traveller, Urbania or bus.' },
          { title: 'Corporate outings', text: 'Team offsites and client visits for offices in Manyata Tech Park and across North Bengaluru, with GST invoices.' },
          { title: 'Weddings and events', text: 'Guest transfers between hotels and venues, from a single Innova to several Urbanias and coaches.' },
        ],
      },
      {
        eyebrow: 'Pickup & landmarks',
        title: 'Pickup anywhere in Hebbal and North Bengaluru',
        paragraphs: [
          'Your trip starts where you are: home, office, hotel or apartment in Hebbal, Kempapura, Bhuvaneshwari Nagar, Nagawara, Thanisandra, Jakkur, Sahakar Nagar, Yelahanka or Manyata Tech Park. The driver comes to your address, so there is no need to travel to our office first.',
          'Hebbal sits where the Outer Ring Road meets Bellary Road (NH 44), around the Hebbal flyover and Hebbal Lake. Trips heading north, such as Nandi Hills or Andhra Pradesh, use Bellary Road straight from here. For Mysore, Coorg and Ooty, an early start helps you clear the city before the morning traffic.',
        ],
      },
      {
        eyebrow: 'Choosing a vehicle',
        title: 'Which vehicle suits your group',
        list: [
          { title: 'Up to 4 people', text: 'A sedan such as a Swift Dzire or Etios is the most economical choice for couples and small families.' },
          { title: '5 to 7 people', text: 'Innova Crysta or Innova Hycross: more room for luggage and comfortable on ghat roads.' },
          { title: '9 to 17 people', text: 'Force Urbania (9 to 17 seats) or a 12-seater Tempo Traveller keeps the group in one vehicle.' },
          { title: '20 or more', text: '21-seater mini bus or 50-seater coach, AC or non-AC, quoted for your route.' },
        ],
      },
    ],
    routesTitle: 'Popular tours from Hebbal',
    routes: ['Mysore', 'Coorg', 'Chikmagalur', 'Ooty', 'Wayanad', 'Hampi', 'Tirupati'].map((d) => ({
      label: `Hebbal to ${d}`,
      href: book(d),
    })),
    faqs: [
      {
        q: 'Do you pick up from Hebbal for outstation trips and tours?',
        a: 'Yes. The driver picks you up from any address in Hebbal and nearby North Bengaluru areas. Kilometres are counted from your pickup point, so you pay for the trip you take.',
      },
      {
        q: 'How is the fare for an outstation round trip worked out?',
        a: `It is a per-kilometre rate with a daily minimum distance, plus a driver bata for each day and ${gst}. Tolls, state permits and parking are paid as applicable. Our booking form calculates the full fare for your route before you confirm.`,
      },
      {
        q: 'What should a group of 10 to 17 people book?',
        a: 'A Force Urbania (available from 9 to 17 seats) or a 12-seater Tempo Traveller. The Urbania is the more premium ride; the Tempo Traveller is the more economical one. For 20 or more people we quote a mini bus or coach.',
      },
      {
        q: 'Can you plan a multi-day tour package?',
        a: 'Yes. Share the places and dates on WhatsApp or by phone, and we will suggest a route and vehicle and send a quote. The same car and driver stay with you for the whole trip.',
      },
      {
        q: 'Do I need to pay in advance?',
        a: 'No. You can pay after the ride by cash or UPI, pay a 25% advance to lock the booking, or pay the full amount online.',
      },
    ],
    related: [
      { href: '/taxi-service-in-hebbal', label: 'Taxi service in Hebbal', text: 'Local hourly packages and one-way cabs' },
      { href: '/airport-taxi-from-hebbal', label: 'Airport taxi from Hebbal', text: 'Fixed fares to Kempegowda International Airport' },
      { href: '/group-booking', label: 'Group and bus bookings', text: 'Quotes for mini buses and coaches' },
      { href: '/blog/tempo-traveller-vs-urbania-vs-innova-group-travel-2027', label: 'Tempo Traveller vs Urbania vs Innova', text: 'Which vehicle suits your group' },
      { href: '/areas-we-serve', label: 'Areas we serve in Bengaluru' },
    ],
  };

  const schema = localServiceLd({
    path: PATH,
    crumb: page.crumb,
    name: 'Tours and travels in Hebbal, Bengaluru',
    serviceType: 'Tour and outstation travel with driver',
    description: DESCRIPTION,
    areas: ['Hebbal', 'Kempapura', 'Jakkur', 'Yelahanka', 'Manyata Tech Park'],
  });

  return <LocalPage page={page} schema={schema} />;
}
