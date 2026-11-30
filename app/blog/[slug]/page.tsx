import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/sections/cta-section";
import { getSiteUrl, siteConfig } from "@/config/site";
import { blogPosts } from "@/content";

export function generateStaticParams(){return blogPosts.map(post=>({slug:post.slug}))}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const post=blogPosts.find(item=>item.slug===slug);if(!post)return{};return{title:post.title,description:post.excerpt,openGraph:{type:"article",title:post.title,description:post.excerpt,url:`${getSiteUrl()}/blog/${post.slug}`}}}

export default async function ArticlePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const post=blogPosts.find(item=>item.slug===slug);if(!post)notFound();return <main id="main"><article><header className="container article-header" data-reveal><p className="eyebrow">{post.category}</p><h1>{post.title}</h1><p className="lead">{post.excerpt}</p><div className="article-meta"><span>{post.date}</span><span>{post.readTime}</span><span>By {siteConfig.name}</span></div></header><div className={`container blog-visual has-image article-cover ${post.accent}`}><Image className="blog-image" src={post.image} alt={post.imageAlt} fill priority sizes="(max-width: 1180px) calc(100vw - 26px), 1180px" /><span className="blog-visual-label">{post.category}</span></div><div className="container article-layout"><aside className="article-toc"><strong>In this article</strong>{post.content.map((section,index)=><a key={section.heading} href={`#section-${index}`}>{section.heading}</a>)}</aside><div className="article-content">{post.content.map((section,index)=><section id={`section-${index}`} key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{section.bullets&&<ul>{section.bullets.map(item=><li key={item}>{item}</li>)}</ul>}</section>)}<div className="article-callout"><strong>A useful rule:</strong> If a marketing tool adds complexity without improving a decision, workflow, or customer experience, it has not earned its place.</div></div></div></article><CTASection /></main>}
