import { BRAND, SITE_URL } from "../home/site";

/** Per-page head: title, description, canonical and social tags. */
export function pageHead({ title, description, path, image = "/images/hero-cold-room-corridor.jpg" }: { title: string; description: string; path: string; image?: string }) {
  const url = `${SITE_URL}${path}`;
  const img = `${SITE_URL}${image}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: BRAND },
      { property: "og:url", content: url },
      { property: "og:image", content: img },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: img },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
