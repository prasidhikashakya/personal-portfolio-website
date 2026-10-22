import Link from "next/link";
export function ServiceCard({ icon, title, text, href }: { icon: string; title: string; text: string; href: string }) { return <article className="service-card"><span className="service-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p><Link className="text-link" href={href}>Learn more <span aria-hidden="true">→</span></Link></article>; }
