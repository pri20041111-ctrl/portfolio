"use client";

import { useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";

export function ContactForm() {
  const origin = useSyncExternalStore(
    () => () => undefined,
    () => window.location.origin,
    () => siteConfig.siteUrl,
  );
  const submitted = useSyncExternalStore(
    () => () => undefined,
    () => new URLSearchParams(window.location.search).get("sent") === "1",
    () => false,
  );

  return <form className="contact-form" action={`https://formsubmit.co/${siteConfig.email}`} method="POST">
    <input type="hidden" name="_subject" value="New portfolio enquiry for Princy Acharya" />
    <input type="hidden" name="_template" value="table" />
    <input type="hidden" name="_next" value={`${origin}/contact?sent=1#message`} />
    <input type="hidden" name="_url" value={`${origin}/contact`} />
    <input className="form-honeypot" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <div className="form-grid">
      <label><span>Name *</span><input name="name" autoComplete="name" required minLength={2} /></label>
      <label><span>Email *</span><input name="email" type="email" autoComplete="email" required /></label>
      <label><span>Business name *</span><input name="business" autoComplete="organization" required minLength={2} /></label>
      <label><span>Website</span><input name="website" type="url" inputMode="url" placeholder="https://" /></label>
      <label><span>Phone <em>(optional)</em></span><input name="phone" type="tel" autoComplete="tel" /></label>
      <label><span>What do you need help with? *</span><select name="need" required defaultValue=""><option value="" disabled>Select one</option><option>Marketing strategy</option><option>Content and social media</option><option>AI tools and automation</option><option>Lead generation</option><option>Conversion optimization</option><option>Not sure yet</option></select></label>
      <label className="form-full"><span>Tell me about your goals and challenges *</span><textarea name="message" rows={6} required minLength={20} maxLength={2000} /></label>
    </div>
    <button type="submit" className="button button-primary form-submit">Send message securely</button>
    <p className="form-disclosure">Your message is securely delivered to Princy by FormSubmit. Your details are used only to respond to your enquiry.</p>
    {submitted && <p className="form-status form-success" role="status">Thanks—your message has been sent to Princy. I&apos;ll get back to you soon.</p>}
  </form>;
}
