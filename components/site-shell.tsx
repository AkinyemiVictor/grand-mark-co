"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "./icons";

const navItems = [
  ["About us", "/about"],
  ["Products", "/products"],
  ["Industries", "/industries"],
  ["Contact", "/contact"],
];

export function Logo() {
  return <Link href="/" className="logo" aria-label="Grand Mark & Co home"><span className="logo-mark">GM</span><span className="logo-copy"><strong>GRAND MARK</strong><small>&amp; CO</small></span></Link>;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="top-line"><div className="container top-line-inner"><span>Commercial &amp; industrial sourcing partner</span><a href="mailto:grandmarkco1@gmail.com"><Icon name="mail" size={14} /> grandmarkco1@gmail.com</a></div></div><div className="container nav-wrap"><Logo /><button className="menu-button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /></button><nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">{navItems.map(([label, href]) => <Link key={href} href={href} className={pathname === href ? "active" : ""} onClick={() => setOpen(false)}>{label}</Link>)}<Link href="/enquire" className="nav-cta" onClick={() => setOpen(false)}>Request an enquiry <Icon name="arrow" size={17} /></Link></nav></div></header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-grid"><div><Logo /><p className="footer-intro">Sourcing confidence. Supplying progress.</p></div><div><p className="footer-label">Explore</p><div className="footer-links"><Link href="/about">About us</Link><Link href="/products">Products &amp; solutions</Link><Link href="/industries">Industries</Link><Link href="/contact">Contact us</Link></div></div><div><p className="footer-label">Let&apos;s talk</p><a className="footer-contact" href="mailto:grandmarkco1@gmail.com"><Icon name="mail" size={17} /> grandmarkco1@gmail.com</a><p className="footer-note">WhatsApp contact will be added once the full business number is confirmed.</p></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Grand Mark &amp; Co Trading Limited</span><span>Serving businesses across Nigeria</span></div></footer>;
}

export function SectionIntro({ eyebrow, title, children, align = "left" }: { eyebrow: string; title: string; children?: React.ReactNode; align?: "left" | "center" }) {
  return <div className={`section-intro ${align === "center" ? "center" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}
