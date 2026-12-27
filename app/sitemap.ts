import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blog-posts";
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
  const staticPages = publicPages.map(({ path, priority }) => ({
    url: new URL(path, `${siteConfig.siteUrl}/`).toString(),
    changeFrequency: "monthly" as const,
    priority,
  }));
  const articles = blogPosts.map((post) => ({
    url: new URL(`/blog/${post.slug}`, `${siteConfig.siteUrl}/`).toString(),
    lastModified: new Date(`${post.publishedAt}T00:00:00.000Z`),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...staticPages, ...articles];
}
