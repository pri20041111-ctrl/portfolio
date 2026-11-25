import type { Metadata } from "next";
import { ButtonLink } from "@/components/shared/button-link";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { siteConfig } from "@/config/site";
import { services } from "@/content";

export const metadata: Metadata = { title: "Services", description: "AI marketing strategy, content, automation, lead generation, digital audits, and conversion support for small businesses." };

export default function ServicesPage(){return <main id="main">
  <section className="page-hero"><div className="container page-hero-inner" data-reveal><p className="eyebrow">Services</p><h1>A smarter marketing system starts with the <span className="accent editorial-italic">right problem.</span></h1><p className="lead">Choose a focused service or begin with a free consultation. We will identify what is holding the business back and the work most likely to help.</p><div className="page-hero-actions"><ButtonLink href={siteConfig.bookingUrl}>Book a free consultation</ButtonLink></div></div></section>
  <section className="section"><div className="container"><SectionHeading eyebrow="What I can help with" title={<>Practical services built around <span className="editorial-italic">clarity, efficiency, and growth.</span></>} intro="No unrealistic guarantees. Each engagement is designed to improve the decisions, systems, and customer journey behind your marketing." /><div className="service-detail-list">{services.map((service,index)=><article className="service-detail" id={service.slug} key={service.slug} data-reveal><span className="service-detail-number">{String(index+1).padStart(2,"0")}</span><div><h2>{service.title}</h2><p className="problem"><strong>The problem it solves:</strong> {service.problem}</p><ButtonLink href={siteConfig.bookingUrl} variant="secondary">Discuss this service</ButtonLink></div><aside><strong>What is included</strong><ul>{service.includes.map(item=><li key={item}>{item}</li>)}</ul><p className="benefit">Designed to help: {service.benefit}</p></aside></article>)}</div></div></section>
  <section className="section section-dark"><div className="container approach-grid"><div data-reveal><p className="eyebrow eyebrow-light">Not sure which service you need?</p><h2>You do not have to diagnose the marketing <span className="editorial-italic">by yourself.</span></h2></div><div data-reveal><p className="lead" style={{color:"#b7c1cf"}}>Start with a free consultation. I will review the current situation, identify the strongest opportunities, and recommend the most useful next step—whether that involves one of these services or not.</p><ButtonLink href={siteConfig.bookingUrl} variant="light">Get your free marketing plan</ButtonLink></div></div></section>
  <CTASection />
</main>}
