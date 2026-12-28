import "server-only";

export type Signup = {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  source: string;
  created_at: string;
};

export type ListResult = { ok: true; rows: Signup[]; lastWeek: number } | { ok: false; reason: "no-key" | "error"; message?: string };

/**
 * Reads every signup with the Supabase secret key (server only; it bypasses RLS).
 * The public publishable key can only insert, so it can't be used here.
 */
export async function listSignups(): Promise<ListResult> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return { ok: false, reason: "no-key" };

  const rows: Signup[] = [];
  const page = 1000;
  try {
    for (let from = 0; ; from += page) {
      const res = await fetch(
        `${url.replace(/\/$/, "")}/rest/v1/early_access?select=id,name,email,phone,source,created_at&order=created_at.desc`,
        {
          headers: { apikey: key, Range: `${from}-${from + page - 1}`, "Range-Unit": "items" },
          cache: "no-store",
        },
      );
      if (!res.ok) return { ok: false, reason: "error", message: `Supabase ${res.status}: ${await res.text()}` };
      const batch = (await res.json()) as Signup[];
      rows.push(...batch);
      if (batch.length < page) break;
    }
  } catch (err) {
    return { ok: false, reason: "error", message: err instanceof Error ? err.message : String(err) };
  }
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const lastWeek = rows.filter((r) => new Date(r.created_at).getTime() >= weekAgo).length;
  return { ok: true, rows, lastWeek };
}
