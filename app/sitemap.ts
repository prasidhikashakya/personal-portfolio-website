import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const publicPages = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.7 },
  { path: "/services", priority: 0.8 },
  { path: "/blog", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map(({ path, priority }) => ({
    url: new URL(path, `${siteConfig.siteUrl}/`).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}
