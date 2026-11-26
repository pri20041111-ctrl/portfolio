import { ArrowRight, Bot, BrainCircuit, ChartNoAxesCombined, CheckCircle2, Clock3, Eye, FileText, Lightbulb, Megaphone, MousePointerClick, Repeat2, Search, Sparkles, Target, Users } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { siteConfig } from "@/config/site";
import { services } from "@/content";

const problems = [
  { icon: FileText, title: "Posting without a strategy", text: "You create content, but you cannot tell whether it is helping the business move forward." },
  { icon: Users, title: "Not enough qualified leads", text: "People see the business online, but too few turn into serious inquiries or customers." },
  { icon: Clock3, title: "Too much manual work", text: "Planning, creating, following up, and reporting consume time you need elsewhere." },
  { icon: BrainCircuit, title: "AI feels overwhelming", text: "You know AI could help, but not which tools to trust or where to start." },
];

const pillars = [
  { icon: Search, title: "Strategy", text: "Understand the business, audience, positioning, competitors, and real growth opportunities." },
  { icon: Bot, title: "AI-powered marketing", text: "Use the right tools for research, content, customer engagement, and execution." },
  { icon: Megaphone, title: "Content and visibility", text: "Build a consistent presence around topics that matter to the right customers." },
  { icon: ChartNoAxesCombined, title: "Growth and conversion", text: "Make the journey from attention to inquiry, sale, and loyalty easier to follow." },
];

const toolkit = [
  { mark: "AI", name: "ChatGPT", category: "Research & ideation" },
  { mark: "CA", name: "Canva", category: "Creative production" },
  { mark: "GA", name: "Google Analytics", category: "Insights & measurement" },
  { mark: "ME", name: "Meta Business Suite", category: "Social management" },
  { mark: "HS", name: "HubSpot", category: "CRM & lead journeys" },
  { mark: "MC", name: "Mailchimp", category: "Email marketing" },
  { mark: "NO", name: "Notion", category: "Planning & systems" },
  { mark: "WP", name: "WordPress", category: "Web presence" },
  { mark: "MK", name: "Make", category: "Workflow automation" },
];

export default function Home() {
  return <main id="main">
    <section className="hero"><div className="container hero-grid">
      <div className="hero-copy">
        <p className="eyebrow">AI marketing expert for small businesses</p>
        <h1 className="hero-title"><span className="hero-line">Turn AI into a</span> <span className="hero-line accent editorial-italic">practical growth system.</span></h1>
        <p className="lead hero-support">I help small business owners attract better-fit customers, create stronger content, and make smarter marketing decisions using AI-powered strategies grounded in how people actually buy.</p>
        <div className="hero-actions hero-action-group"><ButtonLink href={siteConfig.bookingUrl}>Book a free consultation</ButtonLink><ButtonLink href="/services" variant="secondary">Explore my services</ButtonLink></div>
        <div className="hero-proof hero-trust"><span aria-hidden="true"><i>AI</i><i>DM</i><i>↗</i></span><p>Strategy first · AI with purpose · Practical next steps</p></div>
      </div>
      <div className="hero-visual hero-media" aria-label="Portrait of Princy Acharya with marketing strategy indicators">
        <svg className="portrait-contour portrait-contour-one" viewBox="0 0 320 520" aria-hidden="true"><path d="M18 472C71 435 69 355 41 296C11 232 35 169 93 151C154 132 178 84 154 23" /></svg>
        <svg className="portrait-contour portrait-contour-two" viewBox="0 0 300 430" aria-hidden="true"><path d="M277 15C220 51 234 116 262 160C294 211 276 268 221 277C160 287 128 340 151 417" /></svg>
        <div className="portrait-stage"><img className="profile-portrait" src={siteConfig.profileImage} alt="Princy Acharya, AI Marketing Expert" /></div>
        <span className="portrait-signature" aria-hidden="true">Princy</span>
        <span className="portrait-label">Princy Acharya · AI Marketing Expert</span>
        <div className="float-card float-one"><Sparkles size={20}/><small>Content system</small><strong>Clear and consistent</strong></div>
        <div className="float-card float-two"><Target size={20}/><small>Strategy signal</small><strong>Focused on growth</strong><div className="signal" aria-hidden="true"><i style={{height:"30%"}}/><i style={{height:"48%"}}/><i style={{height:"64%"}}/><i style={{height:"82%"}}/><i style={{height:"100%"}}/></div></div>
        <div className="float-card float-three"><Repeat2 size={20}/><small>AI workflow</small><strong>Less repetitive work</strong></div>
      </div>
    </div></section>

    <div className="value-strip"><div className="container value-strip-inner"><div className="value-item"><Eye/>More visibility</div><div className="value-item"><FileText/>Better content</div><div className="value-item"><Users/>Stronger leads</div><div className="value-item"><ChartNoAxesCombined/>Smarter growth</div></div></div>

    <section className="section section-soft"><div className="container">
      <SectionHeading eyebrow="The problem" title={<>Your business doesn’t need more marketing. It needs <span className="accent editorial-italic">better marketing.</span></>} intro="More posts, more tools, and more activity do not automatically create customers. The real problem is usually a system that lacks focus." />
      <div className="problem-grid" data-reveal data-stagger>{problems.map(({icon:Icon,title,text})=><article className="problem-card" key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div>
      <p className="problem-end" data-reveal>That is where I come in: turning scattered marketing work into a clear, usable direction.</p>
    </div></section>

    <section className="section section-dark"><div className="container approach-grid">
      <div className="approach-copy" data-reveal><p className="eyebrow eyebrow-light">My approach</p><h2>I turn AI into a <span className="editorial-italic">practical marketing system</span> for your business.</h2><p className="lead" style={{color:"#b7c1cf"}}>AI works best when it strengthens good marketing—not when it replaces thinking. I connect the tools to your goals, customers, and day-to-day reality.</p><ButtonLink href="/about" variant="light">How I work</ButtonLink></div>
      <div className="approach-panel" data-reveal data-stagger>{pillars.map(({icon:Icon,title,text})=><div className="pillar" key={title}><span className="pillar-icon"><Icon size={22}/></span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
    </div></section>

    <section className="section toolkit-section"><div className="container toolkit-layout">
      <div className="toolkit-intro" data-reveal="left">
        <p className="eyebrow handwritten-note">Tools with a purpose</p>
        <h2>A practical toolkit for <span className="accent editorial-italic">smarter marketing.</span></h2>
        <p className="lead">The right platform should make your strategy easier to execute—not add another complicated system to manage.</p>
        <p className="toolkit-principle">I choose tools around your goals, budget, team, and workflow.</p>
      </div>
      <div className="tool-board" data-reveal="right" data-stagger aria-label="Marketing platforms and tools">
        {toolkit.map((tool)=><article className="tool-card" key={tool.name}><span className="tool-mark" aria-hidden="true">{tool.mark}</span><div><strong>{tool.name}</strong><small>{tool.category}</small></div></article>)}
      </div>
    </div></section>

    <section className="section"><div className="container">
      <SectionHeading eyebrow="Services" title={<>The strategy, systems, and support to market with <span className="editorial-italic">more clarity.</span></>} intro="Start with the constraint that matters most. Each service is shaped around your business—not a fixed agency package." />
      <div className="service-grid" data-reveal data-stagger>{services.slice(0,6).map((service)=><article className="service-card" key={service.slug}><span className="service-icon"><service.icon size={24}/></span><h3>{service.title}</h3><p>{service.description}</p><a href={`/services#${service.slug}`} className="text-link">Learn more</a></article>)}</div>
      <div style={{marginTop:32}}><ButtonLink href="/services" variant="secondary">View all services</ButtonLink></div>
    </div></section>

    <section className="section section-dark"><div className="container">
      <SectionHeading eyebrow="How it works" title={<>A useful plan in <span className="editorial-italic">three straightforward steps.</span></>} intro="The free consultation is a working strategy session—not a disguised sales call." />
      <div className="steps" data-reveal data-stagger><article className="step-card"><h3>Book a free consultation</h3><p>We discuss your business, customers, goals, and the marketing challenges getting in the way.</p></article><article className="step-card"><h3>Get your customized strategy</h3><p>I analyze your current presence and identify the most useful opportunities for improvement.</p></article><article className="step-card"><h3>Start implementing</h3><p>You receive practical recommendations and a plan you can begin using immediately.</p></article></div>
      <div className="steps-cta"><ButtonLink href={siteConfig.bookingUrl} variant="light">Book your free consultation</ButtonLink></div>
    </div></section>

    <section className="section"><div className="container differentiator">
      <div className="difference-statement" data-reveal><p className="eyebrow eyebrow-light">Why work with me</p><h2>Marketing strategy <span className="editorial-italic">meets AI.</span></h2><p>The goal is not to use AI because it is trendy. The goal is to use it where it makes good marketing faster, smarter, and more consistent.</p></div>
      <div className="feature-list" data-reveal data-stagger><article className="feature-card"><Lightbulb/><h3>Strategy first</h3><p>Every tool and tactic connects to a business reason.</p></article><article className="feature-card"><BrainCircuit/><h3>AI with purpose</h3><p>Use cases are chosen for value, not novelty.</p></article><article className="feature-card"><MousePointerClick/><h3>Practical implementation</h3><p>Recommendations come with a clear way to act.</p></article><article className="feature-card"><ChartNoAxesCombined/><h3>Business-focused results</h3><p>Measure what leads to conversations, customers, and growth.</p></article></div>
    </div></section>

    <section className="section section-soft"><div className="container about-preview">
      <div className="about-photo" data-reveal="scale"><img className="profile-portrait" src={siteConfig.profileImage} alt="Princy Acharya, AI Marketing Expert" /></div>
      <div className="about-copy" data-reveal="right"><p className="eyebrow handwritten-note">The person behind the strategy</p><h2>Hi, I’m <span className="accent editorial-italic">{siteConfig.name}.</span></h2><p className="lead">I’m an AI Marketing Expert focused on helping small businesses make technology and digital marketing useful—not complicated.</p><p>I combine customer insight, marketing strategy, creative thinking, and practical AI workflows to help businesses build a stronger presence and turn attention into real opportunities.</p><div className="expertise-pills"><span>AI Marketing</span><span>Digital Strategy</span><span>Content</span><span>Automation</span><span>Lead Generation</span><span>Conversion</span></div><ButtonLink href="/about" variant="secondary">Learn more about me</ButtonLink></div>
    </div></section>

    <section className="section"><div className="container"><SectionHeading eyebrow="The transformation" title={<>From scattered activity to a <span className="editorial-italic">marketing system that makes sense.</span></>} intro="No invented case studies or impossible promises—just the practical shift the work is designed to support." />
      <div className="transformation-grid" data-reveal data-stagger>{[["Random marketing","Strategic priorities"],["Hours of manual work","AI-assisted workflows"],["Low online visibility","A consistent presence"],["Traffic without results","A clearer path to action"]].map(([from,to])=><div className="transformation" key={from}><div><small>From</small><strong>{from}</strong></div><ArrowRight/><div><small>To</small><strong>{to}</strong></div></div>)}</div>
    </div></section>

    <CTASection />
  </main>;
}
