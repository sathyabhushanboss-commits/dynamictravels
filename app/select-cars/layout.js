import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

// SEO metadata for /select-cars (the page itself is a client component).
export const metadata = pageMeta({"title": "Choose Your Vehicle", "description": "Compare Force Urbania, Innova Crysta, Innova Hycross, sedans and Tempo Travellers with live fares for your trip from Bengaluru.", "path": "/select-cars", "extra": {"robots": {"index": false, "follow": false}}});

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Select Vehicle", item: `${SITE.url}/select-cars` },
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
