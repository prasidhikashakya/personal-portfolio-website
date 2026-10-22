"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { consultationHref } from "@/lib/site-config";

const links = [{ href: "/", label: "Home" }, { href: "/about", label: "About me" }, { href: "/services", label: "Services" }, { href: "/blog", label: "Blog" }, { href: "/contact", label: "Contact" }];
export function SiteHeader() {
  const pathname = usePathname(); const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="nav-wrap"><Link className="brand" href="/" aria-label="Prasidhika Shakya, home"><Image className="brand-logo" src="/images/prasidhika-shakya-logo.webp" alt="Prasidhika Shakya — Digital Marketing Strategy" width={977} height={255} priority /></Link><button className="menu-toggle" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}><span/><span/></button><nav id="primary-nav" className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>)}<Link className="button button-small nav-cta" href={consultationHref()} onClick={() => setOpen(false)}>Book a free consultation call <span aria-hidden="true">↗</span></Link></nav></div></header>;
}
