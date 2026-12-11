import Link from "next/link";
import Logo from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="border-t border-borderline bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-12 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
        <div className="sm:col-span-2 space-y-4">
          <Logo />
          <p className="text-sm text-muted font-light max-w-sm">
            Private wealth management and multi-family office services, built for generations.
          </p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="text-xs uppercase tracking-widest font-semibold text-muted">Clients</p>
          <Link href="/login" className="block text-charcoal-secondary hover:text-charcoal">Client Login</Link>
          <Link href="/apply" className="block text-charcoal-secondary hover:text-charcoal">Apply for Custody</Link>
          <Link href="/forgot-password" className="block text-charcoal-secondary hover:text-charcoal">Recover Credentials</Link>
        </div>
        <div className="space-y-3 text-sm">
          <p className="text-xs uppercase tracking-widest font-semibold text-muted">Legal</p>
          <Link href="/privacy" className="block text-charcoal-secondary hover:text-charcoal">Privacy Charter</Link>
          <Link href="/disclosures" className="block text-charcoal-secondary hover:text-charcoal">Regulatory Disclosures</Link>
        </div>
      </div>
      <div className="border-t border-borderline">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-muted">
          <span>© {new Date().getFullYear()} Wealthzy. All rights reserved.</span>
          <span>256-bit encrypted wealth management portal • SIPC protected</span>
        </div>
      </div>
    </footer>
  );
}
