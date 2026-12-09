// Internal links shared across pages (footer, destination cards, home page,
// blog posts). Kept separate from lib/blog so client components can import it
// without pulling in the full blog text.

// Destination slug (app/destinations) → travel guide (lib/blog).
export const GUIDE_FOR_DESTINATION = {
  mysore: { slug: 'bangalore-to-mysore-road-trip-guide', label: 'Mysore travel guide' },
  coorg: { slug: 'coorg-travel-guide-from-bangalore', label: 'Coorg travel guide' },
  chikmagalur: { slug: 'chikmagalur-coffee-trail-guide', label: 'Chikmagalur coffee trail guide' },
  hampi: { slug: 'hampi-travel-guide-ruins-and-boulders', label: 'Hampi travel guide' },
  belur: { slug: 'belur-halebidu-shravanabelagola-day-trip', label: 'Belur, Halebidu & Shravanabelagola guide' },
  halebidu: { slug: 'belur-halebidu-shravanabelagola-day-trip', label: 'Belur, Halebidu & Shravanabelagola guide' },
  shravanabelagola: { slug: 'belur-halebidu-shravanabelagola-day-trip', label: 'Belur, Halebidu & Shravanabelagola guide' },
  ooty: { slug: 'bangalore-to-ooty-road-trip-via-bandipur', label: 'Bangalore to Ooty road trip guide' },
  bandipur: { slug: 'bangalore-to-ooty-road-trip-via-bandipur', label: 'Bandipur & Ooty road trip guide' },
  wayanad: { slug: 'wayanad-travel-guide-from-bangalore', label: 'Wayanad travel guide' },
  munnar: { slug: 'munnar-tea-country-guide', label: 'Munnar tea country guide' },
  gokarna: { slug: 'gokarna-beaches-and-temple-town-guide', label: 'Gokarna travel guide' },
  pondicherry: { slug: 'pondicherry-travel-guide-french-quarter', label: 'Pondicherry travel guide' },
};

// Popular guides for footer / home page link lists.
export const POPULAR_GUIDES = [
  { href: '/blog/long-weekends-2027-road-trips-from-bangalore', name: 'Long weekends 2027' },
  { href: '/blog/weekend-getaways-from-bangalore-2027', name: 'Weekend getaways 2027' },
  { href: '/blog/bangalore-airport-cab-guide-2027', name: 'Bangalore airport cab guide' },
  { href: '/blog/tempo-traveller-vs-urbania-vs-innova-group-travel-2027', name: 'Tempo Traveller vs Urbania' },
  { href: '/blog/bangalore-to-mysore-road-trip-guide', name: 'Bangalore to Mysore trip' },
  { href: '/blog/coorg-travel-guide-from-bangalore', name: 'Coorg from Bangalore' },
  { href: '/blog/bangalore-to-ooty-road-trip-via-bandipur', name: 'Bangalore to Ooty road trip' },
  { href: '/blog/chikmagalur-coffee-trail-guide', name: 'Chikmagalur coffee trail' },
  { href: '/blog/wayanad-travel-guide-from-bangalore', name: 'Wayanad travel guide' },
  { href: '/blog/hampi-travel-guide-ruins-and-boulders', name: 'Hampi travel guide' },
];

// Services → the page / prefilled booking form that sells them.
export const SERVICE_LINKS = [
  { name: 'Airport Transfers', href: '/?tripType=airport#book' },
  { name: 'Local Bengaluru Travel', href: '/?tripType=local#book' },
  { name: 'Outstation Cabs', href: '/?tripType=outstation#book' },
  { name: 'Tours & Travels in Hebbal', href: '/tours-and-travels-in-hebbal' },
  { name: 'Hebbal Taxi Service', href: '/taxi-service-in-hebbal' },
  { name: 'Hebbal to Airport Taxi', href: '/airport-taxi-from-hebbal' },
  { name: 'Force Urbania Rental', href: '/fleet#urbania' },
  { name: 'Innova Crysta Rental', href: '/fleet#innova-crysta' },
  { name: 'Innova Hycross Rental', href: '/fleet#innova-hycross' },
  { name: 'Tempo Traveller Hire', href: '/fleet#tempo-traveller' },
  { name: 'Corporate & Group Travel', href: '/group-booking' },
  { name: 'Wedding Transportation', href: '/group-booking' },
  { name: 'Tour Packages', href: '/destinations' },
];

// Contextual links inside blog post text: the FIRST mention of each phrase
// in a post becomes a link (see linkifyPost). Vehicle / service phrases,
// then other destinations that have their own guide.
export const BLOG_TEXT_LINKS = [
  { re: /\bInnova Crysta\b/, href: '/fleet#innova-crysta' },
  { re: /\bInnova Hycross\b/, href: '/fleet#innova-hycross' },
  { re: /\bTempo Travell?ers?\b/, href: '/fleet#tempo-traveller' },
  { re: /\bUrbania\b/, href: '/fleet#urbania' },
  { re: /\ba sedan\b/, href: '/fleet#sedan' },
  { re: /\byour cab\b/, href: '/?tripType=outstation#book' },
  { re: /\b(?:an )?experienced (?:hill )?driver\b/, href: '/fleet' },
  { re: /\bcomfortable car\b/, href: '/fleet' },
  { re: /\bin a group\b/, href: '/group-booking' },
];

// Place name → guide, for cross-linking blog posts to each other.
export const BLOG_PLACE_LINKS = [
  { re: /\bMysore\b/, href: '/blog/bangalore-to-mysore-road-trip-guide' },
  { re: /\bCoorg\b/, href: '/blog/coorg-travel-guide-from-bangalore' },
  { re: /\bChikmagalur\b/, href: '/blog/chikmagalur-coffee-trail-guide' },
  { re: /\bHampi\b/, href: '/blog/hampi-travel-guide-ruins-and-boulders' },
  { re: /\bBelur\b/, href: '/blog/belur-halebidu-shravanabelagola-day-trip' },
  { re: /\bOoty\b/, href: '/blog/bangalore-to-ooty-road-trip-via-bandipur' },
  { re: /\bGokarna\b/, href: '/blog/gokarna-beaches-and-temple-town-guide' },
  { re: /\bWayanad\b/, href: '/blog/wayanad-travel-guide-from-bangalore' },
  { re: /\bMunnar\b/, href: '/blog/munnar-tea-country-guide' },
  { re: /\bPondicherry\b/, href: '/blog/pondicherry-travel-guide-french-quarter' },
];

/**
 * Split a post's paragraphs into text / link pieces. Each phrase is linked
 * only once per post (first mention), never to the post itself, and at most
 * maxLinks links in total so the article doesn't turn into a link farm.
 * Returns paragraphs[sectionIdx][paraIdx] = [{ text } | { text, href }].
 */
export function linkifyPost(post, maxLinks = 8) {
  const self = `/blog/${post.slug}`;
  // Post-specific links first (post.links: [{ re: 'regex source', href }]).
  const own = (post.links || []).map((l) => ({ re: new RegExp(l.re), href: l.href }));
  const rules = [...own, ...BLOG_TEXT_LINKS, ...BLOG_PLACE_LINKS].filter((r) => r.href !== self);
  const usedRules = new Set();
  const usedHrefs = new Set([self]);
  let count = 0;

  return post.sections.map((section) =>
    section.p.map((para) => {
      let pieces = [{ text: para }];
      for (const rule of rules) {
        if (count >= maxLinks) break;
        if (usedRules.has(rule) || usedHrefs.has(rule.href)) continue;
        const next = [];
        let done = false;
        for (const piece of pieces) {
          const m = !done && !piece.href ? rule.re.exec(piece.text) : null;
          if (!m) {
            next.push(piece);
            continue;
          }
          const before = piece.text.slice(0, m.index);
          const after = piece.text.slice(m.index + m[0].length);
          if (before) next.push({ text: before });
          next.push({ text: m[0], href: rule.href });
          if (after) next.push({ text: after });
          done = true;
        }
        if (done) {
          usedRules.add(rule);
          usedHrefs.add(rule.href);
          count += 1;
        }
        pieces = next;
      }
      return pieces;
    })
  );
}
