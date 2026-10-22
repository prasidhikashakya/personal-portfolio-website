import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
export default function sitemap(): MetadataRoute.Sitemap { const pages = ["", "/about", "/services", "/blog", "/contact", "/privacy", "/terms"]; return pages.map(path => ({ url: `${siteConfig.siteUrl}${path}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })); }
