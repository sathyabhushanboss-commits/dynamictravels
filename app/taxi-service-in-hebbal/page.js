import LocalPage from '@/components/LocalPage';
import { pageMeta } from '@/lib/seo';
import { localServiceLd } from '@/lib/local-schema';
import { loadRates, localRows, oneWayRows, outstationRows, gstLabel } from '@/lib/local-fares';

// Fares come from the live rate card; refresh the page hourly.
export const revalidate = 3600;

const PATH = '/taxi-service-in-hebbal';
const DESCRIPTION =
  'Taxi service in Hebbal, Bengaluru: hourly city packages, one-way drops and round trips in a sedan, Innova Crysta or Hycross with driver. See fares and book.';

export const metadata = pageMeta({
  title: 'Taxi Service in Hebbal, Bengaluru',
  description: DESCRIPTION,
  path: PATH,
  image: { url: '/images/web/crysta11.webp', alt: 'Innova Crysta taxi in Hebbal, Bengaluru' },
});

export default async function TaxiServiceInHebbal() {
  const rates = await loadRates();
  const gst = gstLabel(rates);
  const sedanLocal = rates.vehicles?.sedan?.local?.packages?.[0];

  const page = {
    path: PATH,
    crumb: 'Taxi Service in Hebbal',
    eyebrow: 'Hebbal Kempapura · North Bengaluru',
    h1: 'Taxi Service in Hebbal, Bengaluru',
    answer:
      'Dynamic Travels runs a taxi service from Hebbal Kempapura for local city travel, one-way drops and round trips, using sedans, Innova Crysta and Innova Hycross with drivers. Choose an hourly package or a per-kilometre fare, see the price online and book, or call or WhatsApp us for a cab.',
    book: { href: '/?tripType=local&pickup=Hebbal#book', label: 'Book' },
    waText: 'Hello Dynamic Travels, I need a taxi in Hebbal.',
    image: { src: '/images/web/crysta11.webp', alt: 'Innova Crysta taxi in Hebbal, Bengaluru' },
    highlights: ['Hourly city packages', 'One-way drops', 'Round trips', 'Sedan, Innova Crysta & Hycross'],
    fareSections: [
      {
        title: 'Local hourly packages in Bengaluru',
        intro:
          'For meetings, shopping, hospital visits or a city tour, book the car with a driver for a set number of hours and kilometres. Extra time and distance are charged at the rates shown.',
        rows: localRows(rates),
        footnote: `Plus ${gst}. Parking and tolls, if any, are extra as applicable.`,
      },
      {
        title: 'One-way drops from Hebbal',
        intro: 'Going to another city and not coming back the same day? A one-way drop charges only the distance to your destination, with a minimum distance per trip.',
        rows: oneWayRows(rates),
        footnote: `Plus ${gst}. Tolls and state permits are extra as applicable. One-way drops can be booked from our fleet page or by phone.`,
      },
      {
        title: 'Round trips by taxi',
        intro: 'For a return trip out of the city, the round-trip fare counts kilometres from Hebbal and back, with a daily minimum.',
        rows: outstationRows(rates, ['sedan', 'crysta', 'innova_hycross_hybrid']),
        footnote: `Plus driver bata per day and ${gst}. Tolls, state permits and parking are extra as applicable.`,
      },
    ],
    localSections: [
      {
        eyebrow: 'Pickup points',
        title: 'Where we pick you up in and around Hebbal',
        list: [
          { title: 'Hebbal & Kempapura', text: 'Homes and apartments around Bhuvaneshwari Nagar, Dasarahalli Main Road and the Hebbal flyover, close to our office.' },
          { title: 'Manyata Tech Park', text: 'Office pickups, client visits and evening drops for people working in and around the tech park.' },
          { title: 'Nagawara & Thanisandra', text: 'Daily city runs, school and hospital trips, and drops to railway stations and bus stands.' },
          { title: 'Sahakar Nagar, Jakkur & Yelahanka', text: 'Further north along Bellary Road, convenient for both city trips and the airport.' },
        ],
      },
      {
        eyebrow: 'Choosing a taxi',
        title: 'Sedan or Innova?',
        paragraphs: [
          'A sedan (Swift Dzire, Etios or similar) seats up to 4 and is the most economical choice for city errands and two people with luggage.',
          'An Innova Crysta or Innova Hycross seats up to 7 and has far more luggage space. It is the better choice for families, elderly passengers and longer drives. The Hycross is a hybrid with a quieter, smoother ride.',
        ],
      },
    ],
    routesTitle: 'Book a taxi from Hebbal',
    routes: [
      { label: 'Local hourly package', href: '/?tripType=local&pickup=Hebbal#book' },
      { label: 'Airport drop', href: '/airport-taxi-from-hebbal' },
      { label: 'One-way drop', href: '/fleet#sedan' },
      { label: 'Round trip out of town', href: '/?tripType=outstation&pickup=Hebbal#book' },
    ],
    faqs: [
      {
        q: 'How much does a local taxi package from Hebbal cost?',
        a: sedanLocal
          ? `Our smallest sedan package is ${sedanLocal.hrs} hours / ${sedanLocal.km} km for ₹${sedanLocal.price.toLocaleString('en-IN')} plus ${gst}. Longer packages and Innova packages are listed above, and extra hours or kilometres are charged at the rates shown.`
          : `Local packages are priced by hours and kilometres plus ${gst}; the current rates are listed above.`,
      },
      {
        q: 'What is the difference between a one-way drop and a round trip?',
        a: 'A one-way drop charges only the distance to your destination, with a minimum distance per trip. A round trip counts the kilometres there and back, with a daily minimum and a driver bata for each day.',
      },
      {
        q: 'Can I book a taxi for the same day?',
        a: 'Yes, subject to availability. Call or WhatsApp us for the quickest confirmation, or book online and we will confirm the trip with you.',
      },
      {
        q: 'Can the driver wait while I finish my work?',
        a: 'Yes. With an hourly package the car and driver stay with you for the hours you booked, so you can make several stops in the city.',
      },
      {
        q: 'How do I pay for the taxi?',
        a: 'Pay the driver after the ride by cash or UPI, or pay a 25% advance or the full fare online when you book.',
      },
    ],
    related: [
      { href: '/airport-taxi-from-hebbal', label: 'Airport taxi from Hebbal', text: 'Fixed fares to Kempegowda International Airport' },
      { href: '/tours-and-travels-in-hebbal', label: 'Tours and travels in Hebbal', text: 'Outstation trips and group travel' },
      { href: '/fleet', label: 'Our full fleet', text: 'Every vehicle with live fares' },
      { href: '/areas-we-serve', label: 'Areas we serve in Bengaluru' },
    ],
  };

  const schema = localServiceLd({
    path: PATH,
    crumb: page.crumb,
    name: 'Taxi service in Hebbal, Bengaluru',
    serviceType: 'Taxi service',
    description: DESCRIPTION,
    areas: ['Hebbal', 'Kempapura', 'Manyata Tech Park', 'Nagawara', 'Thanisandra', 'Sahakar Nagar', 'Jakkur', 'Yelahanka'],
  });

  return <LocalPage page={page} schema={schema} />;
}
