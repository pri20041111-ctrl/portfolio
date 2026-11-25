import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { ButtonLink } from "@/components/shared/button-link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Contact", description: "Book a free AI marketing consultation or send a message about your small business marketing goals." };

export default function ContactPage(){return <main id="main">
  <section className="page-hero"><div className="container page-hero-inner" data-reveal><p className="eyebrow">Contact</p><h1>Let’s talk about <span className="accent editorial-italic">your business.</span></h1><p className="lead">Have questions about AI marketing, digital strategy, or growing your business online? Share what you are working on and where you feel stuck.</p></div></section>
  <section className="section" id="consultation"><div className="container contact-layout">
    <aside className="contact-aside" data-reveal="left"><p className="eyebrow">Prefer a strategy call?</p><h2>Get a useful view of <span className="editorial-italic">what your marketing needs next.</span></h2><p>A free consultation includes more than a conversation. I will review the business, identify the strongest opportunities, and outline practical next steps.</p><ul className="consultation-list"><li><CheckCircle2/>Business and presence analysis</li><li><CheckCircle2/>Growth opportunity review</li><li><CheckCircle2/>Customized recommendations</li><li><CheckCircle2/>Practical action plan</li></ul><ButtonLink href="#message" variant="secondary">Send a consultation request</ButtonLink><p style={{marginTop:14,fontSize:".82rem",color:"var(--muted)"}}>Your external booking link can replace this button from one configuration file.</p></aside>
    <div id="message" data-reveal="right"><div style={{marginBottom:24}}><p className="eyebrow handwritten-note">Send a message</p><h2 style={{fontSize:"clamp(2rem,4vw,3.5rem)"}}>Tell me what you need <span className="editorial-italic">help with.</span></h2></div><ContactForm /></div>
  </div></section>
  <section className="section section-dark"><div className="container approach-grid"><div><p className="eyebrow eyebrow-light">What happens next</p><h2>A clear, <span className="editorial-italic">low-pressure process.</span></h2></div><div className="approach-panel"><div className="pillar"><span className="pillar-icon">1</span><div><h3>I review your message</h3><p>I look at the business, goals, and context you have shared.</p></div></div><div className="pillar"><span className="pillar-icon">2</span><div><h3>We choose the right next step</h3><p>If a conversation would be useful, we arrange a focused strategy call.</p></div></div><div className="pillar"><span className="pillar-icon">3</span><div><h3>You leave with clarity</h3><p>You receive practical recommendations—with no obligation to purchase a service.</p></div></div></div></div></section>
</main>}
