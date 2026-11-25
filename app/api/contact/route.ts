import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { inquiries } from "@/db/schema";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  business: z.string().trim().min(2).max(160),
  website: z.union([z.literal(""), z.string().url().max(400)]).optional(),
  phone: z.string().trim().max(60).optional(),
  need: z.string().trim().min(2).max(120),
  message: z.string().trim().min(20).max(2000),
});

export async function POST(request: Request) {
  try {
    const body = schema.safeParse(await request.json());
    if (!body.success) return NextResponse.json({ message: "Please check the form and try again." }, { status: 400 });
    await getDb().insert(inquiries).values({
      ...body.data,
      website: body.data.website || null,
      phone: body.data.phone || null,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact submission failed", error);
    return NextResponse.json({ message: "Something went wrong. Please try again." }, { status: 500 });
  }
}
