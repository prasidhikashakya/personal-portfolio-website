import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogPostContent } from "@/components/blog-post-content";
import { blogPosts } from "@/content/blog-posts";
import { siteConfig } from "@/lib/site-config";

type PageProps = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};
  const canonical = `/blog/${post.slug}`;
  return {
    title: { absolute: post.seoTitle },
    description: post.metaDescription,
    alternates: { canonical },
    openGraph: { type: "article", title: post.seoTitle, description: post.metaDescription, publishedTime: `${post.publishedAt}T00:00:00.000Z`, authors: [post.author], url: new URL(canonical, siteConfig.siteUrl).toString() },
    twitter: { card: "summary_large_image", title: post.seoTitle, description: post.metaDescription },
  };
}

export default async function BlogArticle({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const date = new Date(`${post.publishedAt}T12:00:00`);
  const formattedDate = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(date);

  return <article className="article-page container">
    <div className="breadcrumb"><Link href="/">Home</Link><span> / </span><Link href="/blog">Blog</Link><span> / </span>{post.title}</div>
    <header className="article-header">
      <span className="eyebrow">SMALL BUSINESS GROWTH</span>
      <h1>{post.title}</h1>
      <p className="article-deck">{post.excerpt}</p>
      <p className="article-byline">By {post.author}<span aria-hidden="true">·</span><time dateTime={post.publishedAt}>{formattedDate}</time></p>
    </header>
    <div className="article-prose"><BlogPostContent markdown={post.body} /></div>
    <aside className="article-aside">
      <h2>Ready to make your marketing clearer?</h2>
      <p>Talk with Prasidhika about practical digital marketing strategies for your business.</p>
      <Link className="button" href="/contact">Book a free consultation call <span aria-hidden="true">↗</span></Link>
    </aside>
    <nav className="article-back" aria-label="Article navigation"><Link href="/blog">← Back to Blog</Link><Link href="/contact">Get in touch →</Link></nav>
  </article>;
}
