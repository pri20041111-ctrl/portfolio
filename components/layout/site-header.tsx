"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, siteConfig } from "@/config/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 16));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); cancelAnimationFrame(frame); };
  }, []);

  return <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-open" : ""}`}>
    <div className="container nav-wrap">
      <Link href="/" className="brand" aria-label="Home" onClick={() => setOpen(false)}>
        <span className="brand-logo-frame"><img src={siteConfig.logoImage} alt="" aria-hidden="true" /></span>
        <span><strong>{siteConfig.name}</strong><small>{siteConfig.role}</small></span>
      </Link>
      <button className="menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
        {navigation.map((item) => <Link key={item.href} href={item.href} className={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)) ? "is-active" : undefined} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>)}
        <Link href={siteConfig.bookingUrl} className="button button-primary nav-cta" onClick={() => setOpen(false)}>Book a free consultation</Link>
      </nav>
    </div>
  </header>;
}
