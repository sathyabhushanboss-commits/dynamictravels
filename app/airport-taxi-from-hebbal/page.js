import LocalPage from '@/components/LocalPage';
import { pageMeta } from '@/lib/seo';
import { localServiceLd } from '@/lib/local-schema';
import { loadRates, airportRows, gstLabel } from '@/lib/local-fares';
import { formatINR } from '@/lib/pricing';
import { AIRPORT_ZONE_KM, OUTSTATION_MIN_KM } from '@/lib/trip-zone';

// Fares come from the live rate card; refresh the page hourly.
export const revalidate = 3600;

const PATH = '/airport-taxi-from-hebbal';
const DESCRIPTION =
  'Airport taxi from Hebbal to Kempegowda International Airport (KIA) at fixed fares by sedan, Innova, Tempo Traveller or Urbania. Pickups and drops, day or night.';

export const metadata = pageMeta({
  title: 'Airport Taxi from Hebbal, Bengaluru',
  description: DESCRIPTION,
  path: PATH,
  image: { url: '/images/web/5.webp', alt: 'Dynamic Travels airport pickup' },
});

export default async function AirportTaxiFromHebbal() {
  const rates = await loadRates();
  const gst = gstLabel(rates);
  const rows = airportRows(rates);
  const sedanFare = rates.vehicles?.sedan?.airport?.flat;

  const page = {
    path: PATH,
    crumb: 'Airport Taxi from Hebbal',
    eyebrow: 'Hebbal ⇄ Kempegowda International Airport',
    h1: 'Airport Taxi from Hebbal, Bengaluru',
    answer:
      'Dynamic Travels runs airport taxis between Hebbal and Kempegowda International Airport (KIA) at a fixed fare for each vehicle, from sedans and Innovas to Tempo Travellers and Force Urbanias. Enter your pickup and flight time online for an instant fare and booking, or call or WhatsApp us, day or night.',
    book: { href: '/?tripType=airport&pickup=Hebbal&drop=Kempegowda%20International%20Airport#book', label: 'Book' },
    waText: 'Hello Dynamic Travels, I need an airport taxi from Hebbal.',
    image: { src: '/images/web/5.webp', alt: 'Dynamic Travels airport pickup' },
    highlights: ['Fixed fare, no surge', 'Pickups and drops 24/7', 'Flight tracking on arrivals', 'Sedan to Force Urbania'],
    fareSections: [
      {
        title: 'Hebbal to airport taxi fares',
        intro: 'Each vehicle has one fixed airport fare for pickups and drops within our airport zone, whatever the time of day.',
        rows,
        footnote: `Plus ${gst}. Tolls and parking, if any, are extra as applicable. The fixed fare applies within about ${AIRPORT_ZONE_KM} km of Bengaluru; trips further out are priced as a local package, and trips to another state or of ${OUTSTATION_MIN_KM} km or more as an outstation trip. The booking form does this for you.`,
      },
    ],
    localSections: [
      {
        eyebrow: 'Route & timing',
        title: 'Hebbal to KIA: how long it takes',
        paragraphs: [
          'Hebbal is one of the closest parts of Bengaluru to the airport. From the Hebbal flyover, the drive runs north along Bellary Road (NH 44) and the airport road, roughly 30 km, and usually takes 40 to 60 minutes in normal traffic.',
          'For a domestic flight, plan to reach the airport about two hours before departure, and three hours for an international flight. Add your drive time and a buffer for rain or peak-hour traffic. Bengaluru airport has two terminals, so check yours on the ticket before you leave.',
        ],
      },
      {
        eyebrow: 'Pickup points',
        title: 'Airport pickups across North Bengaluru',
        list: [
          { title: 'Hebbal & Kempapura', text: 'From homes and apartments around Bhuvaneshwari Nagar and Dasarahalli Main Road, near our office.' },
          { title: 'Manyata Tech Park', text: 'Business travel to and from the airport for offices in and around the tech park.' },
          { title: 'Nagawara, Thanisandra & Jakkur', text: 'Quick access to Bellary Road and the airport road.' },
          { title: 'Yelahanka & Sahakar Nagar', text: 'Even closer to the airport, on the same northern route.' },
        ],
      },
      {
        eyebrow: 'Arrivals',
        title: 'Being picked up at the airport',
        paragraphs: [
          'Share your flight number when you book. The driver tracks the landing and adjusts if your flight is early or delayed.',
          'Once you have your bags, call or WhatsApp the driver and walk to the pickup area they name. Keep your phone charged and data on, and note the car number before you land.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much is a taxi from Hebbal to the airport?',
        a: sedanFare
          ? `A sedan is ${formatINR(sedanFare)} fixed, plus ${gst}. Innova, Tempo Traveller, Urbania and other vehicles each have their own fixed fare, listed above.`
          : `Each vehicle has a fixed airport fare plus ${gst}; the current fares are listed above.`,
      },
      {
        q: 'How early should I leave Hebbal for my flight?',
        a: 'The drive usually takes 40 to 60 minutes. Leave so you reach the airport about two hours before a domestic flight and three hours before an international one, with extra time in peak traffic or rain.',
      },
      {
        q: 'Do you run airport taxis late at night and early in the morning?',
        a: 'Yes. Airport pickups and drops run 24 hours a day, 7 days a week, including early-morning and late-night flights.',
      },
      {
        q: 'What happens if my flight is delayed?',
        a: 'Give us your flight number when you book. The driver tracks the arrival time and will be there when you land.',
      },
      {
        q: 'Which vehicle should I book for a family or a group with luggage?',
        a: 'A sedan suits up to 3 or 4 people with normal luggage. For families or large suitcases, choose an Innova Crysta or Hycross. For groups, a Tempo Traveller, Force Urbania or Toyota Commuter carries everyone in one trip.',
      },
      {
        q: 'Is the fare the same if I am picked up outside Hebbal?',
        a: `Yes, within about ${AIRPORT_ZONE_KM} km of Bengaluru (inside Karnataka) the airport fare is the same fixed fare. For pickups further away, the booking form prices the trip as a local or outstation trip and shows the fare before you confirm.`,
      },
    ],
    related: [
      { href: '/blog/bangalore-airport-cab-guide-2027', label: 'Bangalore airport cab guide 2027', text: 'Timings, pickups and what to expect' },
      { href: '/taxi-service-in-hebbal', label: 'Taxi service in Hebbal', text: 'Local packages and one-way cabs' },
      { href: '/tours-and-travels-in-hebbal', label: 'Tours and travels in Hebbal', text: 'Outstation trips and group travel' },
      { href: '/areas-we-serve', label: 'Areas we serve in Bengaluru' },
    ],
  };

  const schema = localServiceLd({
    path: PATH,
    crumb: page.crumb,
    name: 'Airport taxi from Hebbal to Kempegowda International Airport',
    serviceType: 'Airport transfer',
    description: DESCRIPTION,
    areas: ['Hebbal', 'Kempapura', 'Manyata Tech Park', 'Nagawara', 'Thanisandra', 'Jakkur', 'Yelahanka', 'Sahakar Nagar'],
  });

  return <LocalPage page={page} schema={schema} />;
}
