import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import FloatingContact from "@/components/FloatingContact";
import CookieConsent from "@/components/CookieConsent";
import Analytics from "@/components/Analytics";
import LeadCapture from "@/components/LeadCapture";
import { ScrollProgress } from "@/components/Motion";
import { SITE, SOCIAL_LINKS, fullAddress, mapsUrl } from "@/lib/site";

/* =========================================================
   ON-PAGE SEO — site-wide defaults. Each page overrides title,
   description and canonical through its own metadata / layout.js.
========================================================= */

const KEYWORDS = [
  "Force Urbania on rent Bangalore",
  "Urbania rental Bangalore",
  "Urbania 12 seater Bangalore",
  "luxury Urbania for rent Bengaluru",
  "Innova Crysta rental Bangalore",
  "Innova Crysta with driver Bangalore",
  "Innova Crysta for outstation",
  "Innova Hycross rental Bangalore",
  "Innova Hycross hybrid cab Bangalore",
  "Dynamic Travels",
  "cab booking Bangalore",
  "taxi service Bengaluru",
  "airport taxi Bangalore",
  "Bangalore airport cab",
  "outstation cabs from Bangalore",
  "Tempo Traveller rental Bangalore",
  "mini bus rental Bangalore",
  "bus hire Bengaluru",
  "car rental with driver Bangalore",
  "one way taxi Bangalore",
  "Bangalore to Mysore cab",
  "Bangalore to Coorg taxi",
  "Bangalore to Ooty cab",
  "corporate cab service Bangalore",
  "wedding car rental Bangalore",
  "travel agency Bengaluru",
];

export const metadata = {
  metadataBase: new URL(SITE.url),
  // Template adds the brand once. Page titles pass only their own part
  // (see lib/seo.js), so the full title never repeats "Dynamic Travels".
  title: {
    default: "Force Urbania & Innova Rental Bengaluru | Dynamic Travels",
    template: "%s | Dynamic Travels",
  },
  description: SITE.description,
  keywords: KEYWORDS,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "travel",
  // No canonical here on purpose: every page sets its own (lib/seo.js),
  // so child pages never inherit the homepage canonical.
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "Force Urbania, Innova Crysta & Innova Hycross Rental in Bengaluru",
    description: SITE.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Dynamic Travels Force Urbania, Innova Crysta and Hycross fleet" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Force Urbania, Innova Crysta & Hycross Rental — Dynamic Travels",
    description: SITE.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    // Paste the codes from Google Search Console / Bing Webmaster Tools into .env.local
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF8EE" },
    { media: "(prefers-color-scheme: dark)", color: "#0F2A3D" },
  ],
};

/* =========================================================
   STRUCTURED DATA (JSON-LD) — helps Google show the business
   name, phone, address, hours and services in search results.
========================================================= */

// Filled social URLs + the Google Business Profile URL, if set. Omitted when empty.
const sameAs = [...Object.values(SOCIAL_LINKS), SITE.social.google].filter(Boolean);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["TravelAgency", "TaxiService", "LocalBusiness"],
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/images/dynamic-travels-logo.png`,
      image: [`${SITE.url}/og-image.jpg`, `${SITE.url}/images/web/1.webp`, `${SITE.url}/images/web/4.webp`],
      description: SITE.description,
      telephone: SITE.phone,
      // Email deliberately not in the schema (kept out of the page HTML).
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      paymentAccepted: "Cash, UPI, Credit Card, Debit Card, Net Banking",
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address.street,
        addressLocality: SITE.address.locality,
        addressRegion: SITE.address.region,
        postalCode: SITE.address.postalCode,
        addressCountry: SITE.address.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
      hasMap: mapsUrl,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
      areaServed: [
        { "@type": "Place", name: "Hebbal, Bengaluru" },
        { "@type": "Place", name: "Kempapura, Bengaluru" },
        { "@type": "Place", name: "Jakkur, Bengaluru" },
        { "@type": "Place", name: "Yelahanka, Bengaluru" },
        { "@type": "Place", name: "Manyata Tech Park, Bengaluru" },
        { "@type": "City", name: "Bengaluru" },
        { "@type": "State", name: "Karnataka" },
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "State", name: "Kerala" },
        { "@type": "State", name: "Goa" },
      ],
      hasCredential: { "@type": "EducationalOccupationalCredential", name: "ISO 9001:2015 — Car Rental Service" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Travel services",
        itemListElement: [
          "Airport Taxi",
          "Local Cab Rental",
          "Outstation Round Trip",
          "One Way Drop",
          "Force Urbania Rental (9–17 seater)",
          "Innova Crysta Rental with Driver",
          "Innova Hycross Hybrid Rental",
          "Tempo Traveller Rental",
          "Mini Bus & Bus Rental",
          "Corporate & Wedding Transportation",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#business` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <meta name="address" content={fullAddress} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body">
        <ScrollProgress />
        {children}
        <FloatingContact />
        <LeadCapture />
        <CookieConsent />
        {/* Google tag (Ads AW-624365562 + optional GA4) and optional Meta Pixel,
            loaded after the page is interactive. See components/Analytics.js. */}
        <Analytics />
      </body>
    </html>
  );
}
