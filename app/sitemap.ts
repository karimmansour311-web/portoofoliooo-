import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { INDUSTRIES, MARKETS, POSTS, PROJECTS, SERVICES } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";

// Only blog posts that have a full article are listed (the rest are noindex placeholders).
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/industries", "/markets", "/portfolio", "/blog", "/about", "/contact"];
  const entry = (path: string, priority: number, lastModified?: string) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority,
    ...(lastModified ? { lastModified } : {}),
  });
  return [
    ...pages.map((p) => entry(p, p === "" ? 1 : 0.7)),
    ...SERVICES.map((s) => entry(`/services/${s.slug}`, 0.8)),
    ...INDUSTRIES.map((i) => entry(`/industries/${i.slug}`, 0.6)),
    ...MARKETS.map((m) => entry(`/markets/${m.slug}`, 0.6)),
    ...PROJECTS.map((p) => entry(`/portfolio/${p.slug}`, 0.6)),
    ...POSTS.filter((p) => ARTICLES[p.slug]).map((p) => entry(`/blog/${p.slug}`, 0.7, ARTICLES[p.slug].date)),
  ];
}
