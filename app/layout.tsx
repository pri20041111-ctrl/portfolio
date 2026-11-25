import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { SiteEffects } from "@/components/site/site-effects";
import { ButtonLink } from "@/components/site/button-link";
import { siteConfig } from "@/lib/site-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: `${siteConfig.name} | AI Marketing Expert`, template: `%s | ${siteConfig.name}` },
  description: "Practical AI-powered digital marketing strategy for small businesses that want clearer marketing, better content, and more customer opportunities.",
  keywords: ["AI marketing expert", "AI marketing for small businesses", "AI digital marketing", "small business marketing strategy"],
  openGraph: { type: "website", title: `${siteConfig.name} | AI Marketing Expert`, description: "Strategy-first AI marketing for small businesses.", url: siteConfig.siteUrl },
  twitter: { card: "summary_large_image", title: `${siteConfig.name} | AI Marketing Expert`, description: "Strategy-first AI marketing for small businesses." },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&amp;family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,600;1,9..144,700&amp;family=Manrope:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/></head><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader /><div className="page-enter">{children}</div><SiteFooter /><div className="mobile-sticky-cta"><ButtonLink href={siteConfig.bookingUrl}>Book a free consultation</ButtonLink></div><SiteEffects /></body></html>;
}
