import Link from "next/link";
import { navigation, siteConfig } from "@/config/site";
import { services } from "@/content";
import { ButtonLink } from "@/components/shared/button-link";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="container footer-cta" data-reveal>
      <div><p className="eyebrow eyebrow-light handwritten-note">Your next best move</p><h2>Ready to grow with <span className="editorial-italic">smarter marketing?</span></h2></div>
      <div><p>Get an expert view of what is working, what is missing, and where your strongest opportunities are.</p><ButtonLink href={siteConfig.bookingUrl} variant="light">Book a free consultation</ButtonLink></div>
    </div>
    <div className="container footer-grid" data-reveal data-stagger>
      <div className="footer-brand"><Link href="/" className="brand brand-light"><span className="brand-logo-frame"><img src={siteConfig.logoImage} alt="" aria-hidden="true" /></span><span><strong>{siteConfig.name}</strong><small>{siteConfig.role}</small></span></Link><p>Practical AI and digital marketing strategy for small businesses that need a clearer way forward.</p></div>
      <div><h3>Navigate</h3>{navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
      <div><h3>Services</h3>{services.slice(0, 4).map((service) => <Link key={service.slug} href={`/services#${service.slug}`}>{service.title}</Link>)}</div>
      {siteConfig.socialLinks.length > 0 && <div><h3>Connect</h3>{siteConfig.socialLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</div>}
    </div>
    <div className="container footer-bottom" data-reveal><span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span><span>Strategy first. AI with purpose.</span></div>
  </footer>;
}
