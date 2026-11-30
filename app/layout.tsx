import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteEffects } from "@/components/effects/site-effects";
import { ButtonLink } from "@/components/shared/button-link";
import { getSiteUrl, siteConfig } from "@/config/site";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteConfig.name} | AI Marketing Expert`, template: `%s | ${siteConfig.name}` },
  description: "Practical AI-powered digital marketing strategy for small businesses that want clearer marketing, better content, and more customer opportunities.",
  keywords: ["AI marketing expert", "AI marketing for small businesses", "AI digital marketing", "small business marketing strategy"],
  openGraph: { type: "website", title: `${siteConfig.name} | AI Marketing Expert`, description: "Strategy-first AI marketing for small businesses.", url: siteUrl },
  twitter: { card: "summary_large_image", title: `${siteConfig.name} | AI Marketing Expert`, description: "Strategy-first AI marketing for small businesses." },
  icons: { icon: "/brand/favicon.svg", shortcut: "/brand/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Allura&amp;family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&amp;family=Manrope:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/></head><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader /><div className="page-enter">{children}</div><SiteFooter /><div className="mobile-sticky-cta"><ButtonLink href={siteConfig.bookingUrl}>Book a free consultation</ButtonLink></div><SiteEffects /></body></html>;
}
