import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { inquiries } from "@/db/schema";
import { siteConfig } from "@/config/site";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  business: z.string().trim().min(2).max(160),
  website: z.union([z.literal(""), z.string().url().max(400)]).optional(),
  phone: z.string().trim().max(60).optional(),
  need: z.string().trim().min(2).max(120),
  message: z.string().trim().min(20).max(2000),
  _honey: z.string().max(200).optional(),
});

export async function POST(request: Request) {
  try {
    const body = schema.safeParse(await request.json());
    if (!body.success) return NextResponse.json({ message: "Please check the form and try again." }, { status: 400 });

    const { _honey, ...inquiry } = body.data;
    if (_honey) return NextResponse.json({ ok: true });

    const emailResponse = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `New portfolio enquiry from ${inquiry.name}`,
        _template: "table",
        _url: `${siteConfig.siteUrl}/contact`,
        _replyto: inquiry.email,
        Name: inquiry.name,
        Email: inquiry.email,
        "Business name": inquiry.business,
        Website: inquiry.website || "Not provided",
        Phone: inquiry.phone || "Not provided",
        "Help requested": inquiry.need,
        Message: inquiry.message,
      }),
    });

    if (!emailResponse.ok) {
      console.error("FormSubmit delivery failed", emailResponse.status, await emailResponse.text());
      return NextResponse.json({ message: "Your message could not be sent right now. Please email Princy directly." }, { status: 502 });
    }

    try {
      await getDb().insert(inquiries).values({
        ...inquiry,
        website: inquiry.website || null,
        phone: inquiry.phone || null,
      });
    } catch (storageError) {
      console.error("Email sent, but inquiry storage failed", storageError);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact submission failed", error);
    return NextResponse.json({ message: "Something went wrong. Please try again." }, { status: 500 });
  }
}
