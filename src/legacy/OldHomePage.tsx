import Image from "next/image";
import Link from "next/link";

const stats = [
  { value: "$4.2B", label: "Assets under advisement" },
  { value: "38", label: "Families served" },
  { value: "3", label: "Generations on average" },
  { value: "12", label: "Custodial jurisdictions" },
];

const services = [
  {
    title: "Investment Management",
    body: "Discretionary portfolios across public markets, private equity and real assets, built around your liquidity and legacy needs.",
  },
  {
    title: "Family Governance",
    body: "Family charters, councils and next-generation education so decisions stay aligned as wealth passes between generations.",
  },
  {
    title: "Tax & Estate Structuring",
    body: "Cross-border trust, holding and estate planning coordinated with your legal and tax advisors.",
  },
  {
    title: "Global Custody",
    body: "Segregated custody with tier-one banks, consolidated into a single encrypted reporting portal.",
  },
  {
    title: "Philanthropy",
    body: "Foundation set-up, grant strategy and impact reporting for purposeful giving.",
  },
  {
    title: "Lifestyle & Concierge",
    body: "Aviation, property, art and insurance oversight handled by one dedicated relationship team.",
  },
];

const steps = [
  { n: "01", title: "Discovery", body: "A private conversation about your family, your assets and what you want them to achieve." },
  { n: "02", title: "Blueprint", body: "A written wealth plan covering allocation, structure, governance and succession." },
  { n: "03", title: "Stewardship", body: "Ongoing management, quarterly reviews and a portal that shows everything in one place." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-12 lg:py-20 grid gap-10 lg:grid-cols-[1.15fr_1fr] items-center">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted mb-6">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" />
            Private Wealth &amp; Multi-Family Office
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] text-charcoal">
            Wealth, stewarded <em className="italic">across generations.</em>
          </h1>
          <p className="mt-6 text-base text-muted font-light max-w-lg leading-relaxed">
            Wealthzy is a private multi-family office. We manage investments, structures and family governance for a
            small number of families, so they can focus on what matters to them.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="/apply"
              className="bg-accent hover:bg-accent-hover text-charcoal font-medium tracking-wide text-sm py-3.5 px-6 rounded-xl transition text-center"
            >
              Apply for Custody
            </Link>
            <Link
              href="/login"
              className="border border-borderline hover:border-accent text-charcoal font-medium tracking-wide text-sm py-3.5 px-6 rounded-xl transition text-center"
            >
              Client Login
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:ml-auto rounded-3xl overflow-hidden border border-borderline bg-borderline">
          <Image
            src="/building.png"
            alt="Glass skyscraper headquarters in a financial district at golden hour"
            fill
            preload
            sizes="(min-width: 1024px) 448px, 100vw"
            className="object-cover"
          />
          {/* Caption area — intentionally left blank */}
          <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 h-14 sm:h-16 rounded-xl bg-surface border border-borderline shadow-sm" />
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-borderline bg-surface">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-serif text-3xl sm:text-4xl text-charcoal">{s.value}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-16 lg:py-24 scroll-mt-16">
        <p className="text-xs uppercase tracking-widest font-semibold text-muted">Services</p>
        <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mt-2 max-w-xl">
          One team for every part of your family&apos;s wealth.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="p-6 rounded-2xl bg-surface border border-borderline">
              <h3 className="font-serif text-xl text-charcoal">{s.title}</h3>
              <p className="mt-2 text-sm text-muted font-light leading-relaxed">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="bg-surface border-y border-borderline scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <p className="text-xs uppercase tracking-widest font-semibold text-muted">Approach</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mt-2">How we begin.</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="border-t border-borderline pt-6">
                <span className="font-serif text-2xl text-accent">{s.n}</span>
                <h3 className="font-serif text-xl text-charcoal mt-2">{s.title}</h3>
                <p className="mt-2 text-sm text-muted font-light leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Family office CTA */}
      <section id="family-office" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-16 lg:py-24 scroll-mt-16">
        <div className="rounded-3xl bg-charcoal text-page p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-widest font-semibold text-accent">Multi-Family Office</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-2">We take on a limited number of new families each year.</h2>
            <p className="mt-4 text-sm font-light text-borderline leading-relaxed">
              Tell us about your family and your goals. A partner will respond personally within two business days.
            </p>
          </div>
          <Link
            href="/apply"
            className="shrink-0 bg-accent hover:bg-accent-hover text-charcoal font-medium tracking-wide text-sm py-3.5 px-8 rounded-xl transition text-center"
          >
            Start an Application
          </Link>
        </div>
      </section>
    </>
  );
}
