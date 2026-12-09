import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

// SEO metadata for /destinations (the page itself is a client component).
export const metadata = pageMeta({"title": "Destinations & Road Trips from Bengaluru", "description": "Plan trips from Bengaluru to Mysore, Coorg, Ooty, Chikmagalur, Hampi and Kerala in a Force Urbania, Innova Crysta or Innova Hycross with a driver.", "path": "/destinations"});

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Destinations", item: `${SITE.url}/destinations` },
  ],
};

export default function Layout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {children}
    </>
  );
}
