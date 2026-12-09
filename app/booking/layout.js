import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

// SEO metadata for /booking (the page itself is a client component).
export const metadata = pageMeta({"title": "Review & Confirm Your Booking", "description": "Review your fare and confirm your Force Urbania, Innova Crysta, Innova Hycross or cab booking with Dynamic Travels.", "path": "/booking", "extra": {"robots": {"index": false, "follow": false}}});

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Booking", item: `${SITE.url}/booking` },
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
