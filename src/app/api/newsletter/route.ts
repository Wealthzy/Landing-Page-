import { NextResponse } from "next/server";

// TODO: connect to your email provider (Resend audiences, Mailchimp, Beehiiv, ...).
// Until then this only validates the address and logs it on the server.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  console.log("[newsletter] signup:", email);
  return NextResponse.json({ ok: true });
}
