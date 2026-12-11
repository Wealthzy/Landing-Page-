import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/Logo";

export const metadata: Metadata = { title: "Portfolio Dashboard" };

// Sample data for the demo portal.
const summary = [
  { label: "Total Net Worth", value: "$128.4M", change: "+2.4% QTD" },
  { label: "Liquid Assets", value: "$41.9M", change: "+1.1% QTD" },
  { label: "Private Holdings", value: "$63.2M", change: "+3.8% QTD" },
  { label: "Real Assets", value: "$23.3M", change: "+0.6% QTD" },
];

const allocation = [
  { label: "Public Equities", pct: 34 },
  { label: "Private Equity", pct: 28 },
  { label: "Fixed Income", pct: 16 },
  { label: "Real Estate", pct: 14 },
  { label: "Cash & Equivalents", pct: 8 },
];

const activity = [
  { date: "Sep 22", desc: "Capital call — Growth Fund IV", amount: "−$1,250,000" },
  { date: "Sep 18", desc: "Dividend — Global Equity Mandate", amount: "+$184,320" },
  { date: "Sep 12", desc: "Distribution — Infrastructure Partners II", amount: "+$642,900" },
  { date: "Sep 03", desc: "Rebalance — Fixed Income sleeve", amount: "—" },
];

export default function DashboardPage() {
  return (
    <div className="flex-1 flex flex-col">
      <header className="border-b border-borderline bg-surface">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-muted">
            <span className="hidden sm:inline">Client WZ-8849</span>
            <Link href="/login" className="hover:text-charcoal transition">
              Sign Out
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10 py-10 space-y-8">
        <div>
          <p className="text-xs uppercase tracking-widest font-semibold text-muted">Portfolio Overview</p>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mt-1">Good afternoon.</h1>
        </div>

        <section className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {summary.map((s) => (
            <div key={s.label} className="p-5 rounded-2xl bg-surface border border-borderline">
              <p className="text-[11px] uppercase tracking-widest text-muted">{s.label}</p>
              <p className="font-serif text-2xl sm:text-3xl text-charcoal mt-2">{s.value}</p>
              <p className="text-xs text-charcoal-secondary mt-1">{s.change}</p>
            </div>
          ))}
        </section>

        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <section className="p-6 rounded-2xl bg-surface border border-borderline">
            <h2 className="font-serif text-xl text-charcoal">Asset Allocation</h2>
            <ul className="mt-5 space-y-4">
              {allocation.map((a) => (
                <li key={a.label}>
                  <div className="flex justify-between text-sm">
                    <span className="text-charcoal-secondary">{a.label}</span>
                    <span className="text-charcoal font-medium tabular-nums">{a.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-borderline">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${a.pct}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="relative min-h-64 rounded-2xl overflow-hidden border border-borderline bg-borderline">
            <Image
              src="/building.png"
              alt="Wealthzy headquarters at golden hour"
              fill
              sizes="(min-width: 1024px) 400px, 100vw"
              className="object-cover"
            />
            {/* Caption area — intentionally left blank */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 h-14 sm:h-16 rounded-xl bg-surface border border-borderline" />
          </section>
        </div>

        <section className="p-6 rounded-2xl bg-surface border border-borderline">
          <h2 className="font-serif text-xl text-charcoal">Recent Activity</h2>
          <div className="mt-4 -mx-6 px-6 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <tbody>
              {activity.map((a) => (
                <tr key={a.desc} className="border-t border-borderline">
                  <td className="py-3 pr-4 text-muted whitespace-nowrap">{a.date}</td>
                  <td className="py-3 pr-4 text-charcoal-secondary">{a.desc}</td>
                  <td className="py-3 text-right text-charcoal tabular-nums whitespace-nowrap">{a.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </section>
      </main>
    </div>
  );
}
