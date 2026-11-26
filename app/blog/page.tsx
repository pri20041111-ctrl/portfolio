import type { Metadata } from "next";
import Image from "next/image";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { blogPosts } from "@/content";

export const metadata: Metadata = { title: "Blog", description: "Practical articles on AI marketing, digital strategy, content, automation, and small business growth." };

export default function BlogPage(){return <main id="main">
  <section className="page-hero"><div className="container page-hero-inner" data-reveal><p className="eyebrow">Insights</p><h1>Clear ideas for marketing smarter with <span className="accent editorial-italic">AI.</span></h1><p className="lead">Useful frameworks, tool guidance, and practical decisions for small business owners who want more clarity—not more noise.</p></div></section>
  <section className="section"><div className="container"><SectionHeading eyebrow="Latest articles" title={<>Strategy you can <span className="editorial-italic">put to work.</span></>} intro="These are clearly presented as starter articles for the new portfolio, not client results or case studies." /><div className="blog-grid" data-reveal data-stagger>{blogPosts.map(post=><article className="blog-card" key={post.slug}><div className={`blog-visual has-image ${post.accent}`}><Image className="blog-image" src={post.image} alt={post.imageAlt} fill sizes="(max-width: 760px) calc(100vw - 26px), (max-width: 1020px) 50vw, 33vw" /><span className="blog-visual-label">{post.category}</span></div><div className="blog-card-body"><div className="blog-meta"><span>{post.date}</span><span>{post.readTime}</span></div><h3>{post.title}</h3><p>{post.excerpt}</p><a className="text-link" href={`/blog/${post.slug}`}>Read article</a></div></article>)}</div></div></section>
  <CTASection />
</main>}
