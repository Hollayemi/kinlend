import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { posts } from "@/content/posts";
import { privacy } from "@/content/legal/privacy";
import { terms } from "@/content/legal/terms";
import { isDraft } from "@/lib/legal";

// Only pages that exist. Add each new page here as it ships.
const pages = [
  "/", "/how-it-works", "/borrowers", "/find-a-kinmaster", "/impact", "/partners", "/partners/investors",
  "/partners/cooperatives", "/kinmasters", "/kinmasters/apply", "/about", "/contact", "/resources",
  // Legal pages only once signed off (see lib/legal.ts).
  ...(isDraft(privacy) ? [] : ["/legal/privacy"]),
  ...(isDraft(terms) ? [] : ["/legal/terms"]),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  return [
    ...pages.map((p) => ({ url: `${base}${p === "/" ? "" : p}`, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...posts.map((p) => ({ url: `${base}/resources/${p.slug}`, lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
