"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "./icons";

const navItems = [
  ["About us", "/about"],
  ["Products", "/products"],
  ["Industries", "/industries"],
  ["Contact", "/contact"],
];

export function Logo({ light = false }: { light?: boolean }) {
  return <Link href="/" className="logo" aria-label="GRANDMARK & CO home"><Image src={light ? "/brand/grandmark-mark-white.png" : "/brand/grandmark-mark-black.png"} alt="" width={47} height={47} className="logo-mark-image" priority /><span className="logo-copy"><strong>GrandMark &amp; Co.</strong><small>Trading Limited</small></span></Link>;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className={`site-header ${pathname === "/" ? "site-header-home" : ""}`}><div className="container nav-wrap"><nav className="main-nav main-nav-left" aria-label="Main navigation"><Link href="/products" className={pathname === "/products" ? "active" : ""}>Products</Link><Link href="/about" className={pathname === "/about" ? "active" : ""}>About us</Link><Link href="/contact" className={pathname === "/contact" ? "active" : ""}>Contact us</Link></nav><Logo light={pathname === "/"} /><button className="menu-button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /></button><nav className={open ? "mobile-nav is-open" : "mobile-nav"} aria-label="Mobile navigation"><Link href="/products" onClick={() => setOpen(false)}>Products</Link><Link href="/about" onClick={() => setOpen(false)}>About us</Link><Link href="/contact" onClick={() => setOpen(false)}>Contact us</Link><Link href="/industries" onClick={() => setOpen(false)}>Industries</Link><Link href="/enquire" className="nav-cta" onClick={() => setOpen(false)}>Get in touch <Icon name="arrow" size={17} /></Link></nav><nav className="main-nav main-nav-right" aria-label="Secondary navigation"><Link href="/industries" className={pathname === "/industries" ? "active" : ""}>Industries</Link><Link href="/enquire" className="nav-cta">Get in touch <Icon name="arrow" size={17} /></Link></nav></div></header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-grid"><div><Logo light /><p className="footer-intro">Sourcing confidence. Supplying progress.</p></div><div><p className="footer-label">Explore</p><div className="footer-links"><Link href="/about">About us</Link><Link href="/products">Products &amp; solutions</Link><Link href="/industries">Industries</Link><Link href="/contact">Contact us</Link></div></div><div><p className="footer-label">Let&apos;s talk</p><a className="footer-contact" href="mailto:grandmarkco1@gmail.com"><Icon name="mail" size={17} /> grandmarkco1@gmail.com</a><p className="footer-note">WhatsApp contact will be added once the full business number is confirmed.</p></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} GRANDMARK &amp; CO Trading Limited</span><span>Serving businesses across Nigeria</span></div></footer>;
}

export function SectionIntro({ eyebrow, title, children, align = "left" }: { eyebrow: string; title: string; children?: React.ReactNode; align?: "left" | "center" }) {
  return <div className={`section-intro ${align === "center" ? "center" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}
