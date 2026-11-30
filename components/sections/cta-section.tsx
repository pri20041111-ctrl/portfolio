import { Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/shared/button-link";

export function CTASection() {
  return <section className="section section-cta"><div className="container cta-card" data-reveal>
    <div><p className="eyebrow handwritten-note">Free strategy session</p><h2>Find out <span className="editorial-italic">what your marketing needs next.</span></h2><p>I&apos;ll review your business and current online presence, identify the strongest opportunities, and give you a practical plan you can start using immediately.</p><ButtonLink href={siteConfig.bookingUrl}>Book a free consultation</ButtonLink><small>No obligation. No generic pitch. Just a useful next step.</small></div>
    <ul>
      <li><Check /> Business and online presence analysis</li>
      <li><Check /> Priority growth opportunities</li>
      <li><Check /> Customized marketing recommendations</li>
      <li><Check /> Practical action plan and AI tools</li>
    </ul>
  </div></section>;
}
