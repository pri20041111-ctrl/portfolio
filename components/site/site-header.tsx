"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation, siteConfig } from "@/lib/site-data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="container nav-wrap">
      <a href="/" className="brand" aria-label="Home" onClick={() => setOpen(false)}>
        <span className="brand-monogram">{siteConfig.shortName}</span>
        <span><strong>{siteConfig.name}</strong><small>{siteConfig.role}</small></span>
      </a>
      <button className="menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
        {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
        <a href={siteConfig.bookingUrl} className="button button-primary nav-cta" onClick={() => setOpen(false)}>Book a free consultation</a>
      </nav>
    </div>
  </header>;
}
