import { getSession } from "@/lib/admin-session";
import { listSignups } from "@/lib/early-access-store";

function csvCell(v: string | number | null) {
  let s = v == null ? "" : String(v);
  // Stop spreadsheet apps from treating a cell as a formula.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function GET() {
  if (!(await getSession())) return new Response("Unauthorized", { status: 401 });

  const result = await listSignups();
  if (!result.ok) return new Response("Could not load signups", { status: 502 });

  const lines = [
    ["Name", "Email", "Phone", "Signed up (UTC)", "Source"].join(","),
    ...result.rows.map((r) => [r.name, r.email, r.phone, r.created_at, r.source].map(csvCell).join(",")),
  ];
  const date = new Date().toISOString().slice(0, 10);
  return new Response("\uFEFF" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="wealthzy-early-access-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
