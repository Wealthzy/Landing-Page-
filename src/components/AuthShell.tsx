import Image from "next/image";
import Link from "next/link";
import Logo from "./Logo";

export default function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-10">
      <main className="w-full max-w-6xl min-h-[640px] bg-surface border border-borderline rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden flex flex-col lg:flex-row">
        <section className="w-full lg:w-[68%] p-6 sm:p-10 lg:p-14 flex flex-col justify-between order-2 lg:order-1">
          <div className="flex items-center justify-between pb-8">
            <Logo />
            <div className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-wider text-muted">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" />
              <span>Global Portal (EN)</span>
            </div>
          </div>

          <div className="max-w-md w-full my-auto py-4">{children}</div>

          <footer className="pt-8 border-t border-borderline flex flex-col sm:flex-row items-center justify-between text-[11px] text-muted gap-2">
            <div className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect height="11" rx="2" ry="2" strokeWidth="2" width="18" x="3" y="11" />
                <path d="M7 11V7a5 5 0 0110 0v4" strokeWidth="2" />
              </svg>
              <span>256-bit encrypted wealth management portal • SIPC protected</span>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <Link className="hover:text-charcoal transition" href="/privacy">
                Privacy Charter
              </Link>
              <span>•</span>
              <Link className="hover:text-charcoal transition" href="/disclosures">
                Regulatory Disclosures
              </Link>
            </div>
          </footer>
        </section>

        <section className="w-full lg:w-[32%] p-3 sm:p-4 order-1 lg:order-2 flex">
          <div className="relative w-full h-64 sm:h-80 lg:h-auto min-h-[300px] lg:min-h-[580px] rounded-2xl overflow-hidden bg-borderline">
            <Image
              src="/building.png"
              alt="Glass skyscraper headquarters in a financial district at golden hour"
              fill
              preload
              sizes="(min-width: 1024px) 360px, 100vw"
              className="object-cover object-center brightness-[0.98] contrast-[1.02]"
            />
            {/* Caption area — intentionally left blank */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 h-14 sm:h-16 rounded-xl bg-surface border border-borderline shadow-sm" />
          </div>
        </section>
      </main>
    </div>
  );
}
