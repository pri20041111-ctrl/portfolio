"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(form));
    if (String(data.message || "").trim().length < 20) {
      setStatus("error"); setMessage("Please add a little more detail—at least 20 characters."); return;
    }
    setStatus("loading"); setMessage("");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New portfolio enquiry from ${String(data.name)}`,
          _template: "table",
          _url: `${siteConfig.siteUrl}/contact`,
          _replyto: String(data.email),
          _honey: String(data._honey || ""),
          Name: String(data.name),
          Email: String(data.email),
          "Business name": String(data.business),
          Website: String(data.website || "Not provided"),
          Phone: String(data.phone || "Not provided"),
          "Help requested": String(data.need),
          Message: String(data.message),
        }),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "Something went wrong.");
      setStatus("success"); setMessage("Thanks—your message has been sent to Princy. I'll get back to you soon."); form.reset();
    } catch (error) {
      setStatus("error"); setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return <form className="contact-form" onSubmit={handleSubmit} noValidate>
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
    <button type="submit" className="button button-primary form-submit" disabled={status === "loading"}>{status === "loading" ? <><LoaderCircle className="spin" /> Sending…</> : "Send message"}</button>
    <p className="form-disclosure">Your message is securely delivered to Princy by FormSubmit. Your details are used only to respond to your enquiry.</p>
    {message && <p className={`form-status form-${status}`} role="status">{message}</p>}
  </form>;
}
