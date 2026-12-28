import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/landing/Logo";
import { getSession } from "@/lib/admin-session";
import { listSignups } from "@/lib/early-access-store";
import { logout } from "./actions";
import LoginForm from "./LoginForm";
import SignupTable from "./SignupTable";

export const metadata: Metadata = {
  title: { absolute: "Admin | Wealthzy" },
  robots: { index: false, follow: false },
};

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-3xl border border-navy/10 bg-white p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/50">{label}</p>
      <p className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums">{value}</p>
    </div>
  );
}

export default async function AdminPage() {
  const user = await getSession();

  if (!user) {
    return (
      <main className="grid min-h-svh place-items-center bg-sand/40 px-4 py-16">
        <div className="w-full max-w-sm rounded-[28px] border border-navy/10 bg-cream p-7 sm:p-9 shadow-[0_30px_80px_-30px_rgba(30,32,45,0.35)]">
          <Link href="/" aria-label="Back to Wealthzy">
            <Logo />
          </Link>
          <h1 className="mt-8 text-2xl font-semibold tracking-tight">Admin sign in</h1>
          <p className="mt-1 text-sm text-navy/60">Early access dashboard</p>
          <LoginForm />
        </div>
      </main>
    );
  }

  const result = await listSignups();
  const rows = result.ok ? result.rows : [];
  const thisWeek = result.ok ? result.lastWeek : 0;

  return (
    <main className="min-h-svh bg-sand/30 text-navy">
      <header className="border-b border-navy/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="Back to Wealthzy">
            <Logo />
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden sm:inline text-navy/60">
              Signed in as <strong className="font-semibold text-navy">{user}</strong>
            </span>
            <form action={logout}>
              <button type="submit" className="rounded-full border border-navy/20 px-4 py-2 font-semibold hover:bg-white transition">
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terra-deep">Dashboard</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Early access list</h1>

        {!result.ok && result.reason === "no-key" && (
          <div role="alert" className="mt-6 rounded-3xl border border-terra/40 bg-white p-6">
            <p className="font-semibold">One more step to see the list</p>
            <p className="mt-1 text-sm text-navy/65">
              The website key can only add signups, so reading them needs your Supabase <strong>secret key</strong>. In
              Supabase open <em>Project Settings → API Keys → Secret keys</em>, copy it, and set{" "}
              <code className="rounded bg-cream px-1.5 py-0.5">SUPABASE_SECRET_KEY=</code> in <code className="rounded bg-cream px-1.5 py-0.5">.env.local</code>,
              then reload this page.
            </p>
          </div>
        )}
        {!result.ok && result.reason === "error" && (
          <div role="alert" className="mt-6 rounded-3xl border border-terra/40 bg-white p-6">
            <p className="font-semibold">Couldn&apos;t load signups from Supabase</p>
            <p className="mt-1 break-all font-mono text-xs text-navy/60">{result.message}</p>
          </div>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <Stat label="Total signups" value={rows.length} />
          <Stat label="Last 7 days" value={thisWeek} />
          <Stat label="With email" value={rows.filter((r) => r.email).length} />
          <Stat label="With phone" value={rows.filter((r) => r.phone).length} />
        </div>

        <div className="mt-6">
          <SignupTable rows={rows} />
        </div>
      </div>
    </main>
  );
}
