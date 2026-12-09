import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

// SEO metadata for /group-booking (the page itself is a client component).
export const metadata = pageMeta({"title": "Group Travel: Tempo Traveller & Bus Hire", "description": "Hire a Force Urbania, 12-seater Tempo Traveller, mini bus or coach in Bengaluru for weddings, pilgrimages, corporate events and tours. Get a quick quote.", "path": "/group-booking"});

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Group Travel", item: `${SITE.url}/group-booking` },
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
