"use client";

import { useMemo, useState } from "react";
import type { Signup } from "@/lib/early-access-store";

const fmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

function prettyPhone(p: string) {
  const m = p.match(/^\+91(\d{5})(\d{5})$/);
  return m ? `+91 ${m[1]} ${m[2]}` : p;
}

export default function SignupTable({ rows }: { rows: Signup[] }) {
  const [q, setQ] = useState("");
  // Signup number: oldest is #1. Rows arrive newest first.
  const number = useMemo(() => new Map(rows.map((r, i) => [r.id, rows.length - i])), [rows]);
  // A row is a "repeat" if an older row already used the same email or phone.
  const repeats = useMemo(() => {
    const seen = new Set<string>();
    const out = new Set<number>();
    for (const r of [...rows].reverse()) {
      const keys = [r.email && `e:${r.email.toLowerCase()}`, r.phone && `p:${r.phone}`].filter(Boolean) as string[];
      if (keys.some((k) => seen.has(k))) out.add(r.id);
      keys.forEach((k) => seen.add(k));
    }
    return out;
  }, [rows]);
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return rows;
    const digits = s.replace(/\D/g, "");
    return rows.filter(
      (r) =>
        r.name.toLowerCase().includes(s) ||
        (r.email ?? "").includes(s) ||
        (digits.length >= 3 && (r.phone ?? "").includes(digits)),
    );
  }, [q, rows]);

  return (
    <div className="rounded-3xl border border-navy/10 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 p-4 sm:p-5">
        <label className="relative w-full sm:max-w-xs">
          <span className="sr-only">Search signups</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, email or phone"
            className="w-full rounded-full border border-navy/20 bg-cream/40 px-4 py-2.5 text-sm text-navy placeholder:text-navy/40"
          />
        </label>
        <div className="flex items-center gap-3 text-sm text-navy/60">
          <span>
            {filtered.length} of {rows.length}
          </span>
          <a
            href="/admin/export"
            className="rounded-full border border-navy/20 px-4 py-2 font-semibold text-navy hover:bg-cream transition"
          >
            Download CSV
          </a>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="p-10 text-center text-navy/50">{rows.length === 0 ? "No signups yet." : "No matches."}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-cream/50 text-xs uppercase tracking-[0.12em] text-navy/55">
              <tr>
                <th className="px-5 py-3 font-semibold">#</th>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">Phone</th>
                <th className="px-5 py-3 font-semibold">Signed up (IST)</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-t border-navy/5 hover:bg-cream/30">
                  <td className="px-5 py-3.5 text-navy/40 tabular-nums">{number.get(r.id)}</td>
                  <td className="px-5 py-3.5 font-semibold text-navy">
                    {r.name}
                    {repeats.has(r.id) && (
                      <span
                        title="This email or phone signed up before"
                        className="ml-2 rounded-full bg-sand/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-terra-deep"
                      >
                        Repeat
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    {r.email ? (
                      <a href={`mailto:${r.email}`} className="text-navy hover:text-terra-deep">
                        {r.email}
                      </a>
                    ) : (
                      <span className="text-navy/30">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 tabular-nums">
                    {r.phone ? (
                      <a href={`tel:${r.phone}`} className="text-navy hover:text-terra-deep">
                        {prettyPhone(r.phone)}
                      </a>
                    ) : (
                      <span className="text-navy/30">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-navy/60 tabular-nums">
                    {fmt.format(new Date(r.created_at))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
