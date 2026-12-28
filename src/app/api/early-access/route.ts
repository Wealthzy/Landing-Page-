import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME = /^[\p{L}][\p{L}\p{M}' .-]*$/u;

/** Accepts Indian mobile numbers with or without +91 / 0, plus spaces or dashes. */
function normalisePhone(raw: string) {
  const digits = raw.replace(/[\s()-]/g, "");
  const m = digits.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return m ? `+91${m[1]}` : null;
}

type Entry = { name: string; email: string | null; phone: string | null; source: string };

/** Insert into Supabase via its REST API. The table only allows inserts (see supabase/early_access.sql). */
async function saveToSupabase(url: string, key: string, entry: Entry) {
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/early_access`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(entry),
    cache: "no-store",
  });
  if (res.ok) return "saved" as const;
  // 409 = unique email/phone already on the list. Treat as success so we don't reveal who signed up.
  if (res.status === 409) return "duplicate" as const;
  throw new Error(`supabase ${res.status}: ${await res.text()}`);
}

/**
 * Early-access signup.
 * - With NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY set, rows go to the
 *   `early_access` table in Supabase.
 * - Without them, during local development only, signups go to data/early-access.jsonl.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ").slice(0, 100) : "";
  const emailRaw = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phoneRaw = typeof body.phone === "string" ? body.phone.trim() : "";

  if (name.length < 2 || !NAME.test(name)) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!emailRaw && !phoneRaw) {
    return NextResponse.json({ error: "Add your email or phone number. One is required." }, { status: 400 });
  }
  if (emailRaw && (!EMAIL.test(emailRaw) || emailRaw.length > 254)) {
    return NextResponse.json({ error: "That email doesn't look right." }, { status: 400 });
  }
  const phone = phoneRaw ? normalisePhone(phoneRaw) : null;
  if (phoneRaw && !phone) {
    return NextResponse.json({ error: "Enter a 10-digit Indian mobile number." }, { status: 400 });
  }

  const entry: Entry = { name, email: emailRaw || null, phone, source: "landing" };

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  try {
    if (url && key) {
      await saveToSupabase(url, key, entry);
    } else if (process.env.NODE_ENV !== "production") {
      const dir = path.join(process.cwd(), "data");
      await mkdir(dir, { recursive: true });
      await appendFile(
        path.join(dir, "early-access.jsonl"),
        JSON.stringify({ ...entry, createdAt: new Date().toISOString() }) + "\n",
      );
    } else {
      console.error("[early-access] Supabase env vars are not set; signup not stored");
      return NextResponse.json({ error: "Signups are not open yet." }, { status: 503 });
    }
  } catch (err) {
    console.error("[early-access] failed to store signup", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
