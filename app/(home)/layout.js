import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

// Homepage metadata. The page itself is a client component, so it lives in
// this route-group layout ("(home)" does not change the URL).
// Canonical is the clean "/", so /?tripType=…&drop=… booking links all
// canonicalise to the homepage.
export const metadata = pageMeta({
  title: { absolute: "Force Urbania & Innova Rental Bengaluru | Dynamic Travels" },
  description: SITE.description,
  path: "/",
});

export default function HomeLayout({ children }) {
  return children;
}
