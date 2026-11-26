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

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
