import type { MetadataRoute } from "next";
import { NEWS, SITE, VENTURES } from "@/content/site";

const PAGES = ["", "/about", "/ventures", "/care", "/innovations", "/research", "/founders", "/recognition", "/impact", "/newsroom", "/careers", "/partnerships", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...PAGES.map((p) => ({ url: `${SITE.url}${p}`, lastModified: now, priority: p === "" ? 1 : 0.7 })),
    ...VENTURES.map((v) => ({ url: `${SITE.url}/ventures/${v.slug}`, lastModified: now, priority: 0.6 })),
    ...NEWS.map((n) => ({ url: `${SITE.url}/newsroom/${n.slug}`, lastModified: now, priority: 0.5 })),
  ];
}
