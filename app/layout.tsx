import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL(siteConfig.siteUrl), alternates: { canonical: "/" }, title: { default: "Digital Marketing Strategist | Prasidhika Shakya", template: "%s | Prasidhika Shakya" }, description: siteConfig.description, openGraph: { type: "website", locale: "en_US", siteName: "Prasidhika Shakya — Digital Marketing Strategist", title: "Digital Marketing Strategist | Prasidhika Shakya", description: siteConfig.description }, twitter: { card: "summary_large_image", title: "Digital Marketing Strategist | Prasidhika Shakya", description: siteConfig.description } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { const person = { "@context": "https://schema.org", "@type": "Person", "@id": `${siteConfig.siteUrl}/#person`, name: siteConfig.name, jobTitle: siteConfig.title, description: siteConfig.description, url: siteConfig.siteUrl }; return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader /><main id="main">{children}</main><SiteFooter /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}/></body></html>; }
