export const siteConfig = {
  name: "Princy Acharya",
  shortName: "PA",
  role: "AI Marketing Expert",
  email: "princyelido@gmail.com",
  siteUrl: "https://ai-marketing-expert-portfolio.etherealloach3.chatgpt.site",
  bookingUrl: "/contact#consultation",
  logoImage: "/brand/princy-acharya-logo-handcrafted.webp",
  profileImage: "/images/princy-acharya-portrait.webp",
  socialLinks: [] as { label: string; href: string }[],
};

export function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const vercelProductionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

  if (configuredUrl) return configuredUrl.replace(/\/$/, "");
  if (vercelProductionDomain) return `https://${vercelProductionDomain}`;
  return siteConfig.siteUrl;
}

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
