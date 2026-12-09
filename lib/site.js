// Central business details — used by the header, footer, floating buttons,
// SEO metadata and structured data.

// The ONLY public domain of the site. Deliberately not read from an env var:
// a stale NEXT_PUBLIC_SITE_URL on the host once pointed every canonical,
// sitemap and schema URL at the wrong domain.
export const SITE_URL = 'https://www.dynamictravelss.com';

// Name, address and phone (NAP) must match the Google Business Profile
// exactly on every page, so they are fixed here rather than read from env.
export const SITE = {
  name: 'Dynamic Travels',
  url: SITE_URL,
  phone: '+917349016519',
  phoneDisplay: '+91 73490 16519',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '917349016519',
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'dynamictours76@gmail.com',
  tagline: 'Force Urbania, Innova Crysta & Innova Hycross Rental in Bengaluru',
  description:
    'Rent Force Urbania, Innova Crysta and Innova Hycross with driver in Bengaluru for airport transfers, outstation trips and tours. Live fares, 24/7 support.',
  address: {
    street: 'No. 91, 1st Floor, 11th A Cross, Dasarahalli Main Road, Bhuvaneshwari Nagar, Hebbal Kempapura',
    locality: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560024',
    country: 'IN',
  },
  hours: 'Open 24 hours, 7 days a week',
  geo: { lat: 13.0554812, lng: 77.6033764 },
  placeId: 'ChIJ_bedymMXrjsRYBvkr5yNcok',
  social: {
    // Add your real profile URLs here — they feed the sameAs field in schema.
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || '',
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || '',
    google: process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL || '',
  },
};

// Social profiles. Fill in a URL to show its icon in the footer and add it
// to the business schema's sameAs. Empty = hidden / left out.
export const SOCIAL_LINKS = {
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || '',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
  x: '',
  linkedin: '',
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || '',
};

export const telLink = `tel:${SITE.phone.replace(/\s+/g, '')}`;
export const mailLink = (subject = 'Booking enquiry — Dynamic Travels') =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
export const waLink = (text = 'Hello Dynamic Travels, I would like to book a vehicle.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

// Google Maps listing (by place ID) and directions to the office.
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.name)}&query_place_id=${SITE.placeId}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.name)}&destination_place_id=${SITE.placeId}`;

export const fullAddress = `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region} ${SITE.address.postalCode}, India`;
