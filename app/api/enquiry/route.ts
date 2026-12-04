import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  if (clean(body.website, 50)) return NextResponse.json({ ok: true }); // honeypot

  const row = {
    name: clean(body.name, 100),
    email: clean(body.email, 200),
    service: clean(body.service, 100),
    budget: clean(body.budget, 50) || null,
    timeline: clean(body.timeline, 50) || null,
    call_date: /^\d{4}-\d{2}-\d{2}$/.test(clean(body.call_date, 10)) ? clean(body.call_date, 10) : null,
    message: clean(body.message, 4000),
  };

  if (!row.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(row.email) || !row.service || row.message.length < 20) {
    return NextResponse.json({ error: "Please fill in your name, a valid email, the service and a short description." }, { status: 400 });
  }

  const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const { error } = await supabase.from("enquiries").insert(row);
     if (error) {
    console.error("Supabase insert failed:", error.message, error.code);
    return NextResponse.json({ error: "Could not save your enquiry. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
