import type { Metadata } from "next";
import { BookingProvider } from "@/components/landing/BookingProvider";
import BookButton from "@/components/landing/BookButton";
import Hero from "@/components/landing/Hero";
import { GoalWidget, OverlapWidget, RebalanceWidget, RiskWidget } from "@/components/landing/FinanceWidgets";
import Marquee from "@/components/landing/Marquee";
import LandingHeader from "@/components/landing/LandingHeader";
import Logo from "@/components/landing/Logo";
import EarlyAccessForm from "@/components/landing/EarlyAccessForm";
import NewsletterForm from "@/components/landing/NewsletterForm";
import Reveal from "@/components/landing/Reveal";
import TypewriterText from "@/components/landing/TypewriterText";
import SmoothScroll from "@/components/landing/SmoothScroll";
import StackCards, { type StackItem } from "@/components/landing/StackCards";
import ChatWidget from "@/components/landing/ChatWidget";
import PromiseLine from "@/components/landing/PromiseLine";

export const metadata: Metadata = {
  title: { absolute: "Wealthzy | Wealth that's planned, not sold" },
  description:
    "One clear plan around your goals, checked every market day, explained in plain words. Book a free 30-minute portfolio review.",
};

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-10";
const title = "text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight text-balance";
const kicker = "text-xs font-semibold uppercase tracking-[0.2em]";

/* ---------- small visuals for the comparison cards ---------- */

function DaysVisual() {
  return (
    <div className="flex gap-3">
      {["M", "T", "W", "T", "F"].map((d, i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-navy text-sand">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </span>
          <span className="text-xs font-semibold text-navy/60">{d}</span>
        </div>
      ))}
    </div>
  );
}

function DriftVisual() {
  return (
    <svg viewBox="0 0 260 140" className="w-full max-w-xs" aria-hidden="true">
      <rect x="0" y="45" width="260" height="50" rx="8" fill="#1e202d" opacity="0.08" />
      <text x="8" y="40" fontSize="10" fill="#1e202d" opacity="0.55" fontWeight="600">TARGET RANGE</text>
      <path d="M0 75 C40 60 70 85 110 70 S170 50 200 30" fill="none" stroke="#1e202d" strokeWidth="2.5" />
      <circle cx="200" cy="30" r="7" fill="#b68972" />
      <circle cx="200" cy="30" r="14" fill="#b68972" opacity="0.25" />
      <text x="150" y="128" fontSize="11" fill="#1e202d" fontWeight="700">Flagged same day</text>
    </svg>
  );
}

function MessageVisual() {
  return (
    <div className="max-w-xs rounded-2xl rounded-bl-sm bg-navy p-5 text-sm leading-relaxed text-cream shadow-lg">
      Markets fell today. You&apos;re still on target. Nothing changes in your plan.
    </div>
  );
}

function GoalsVisual() {
  return (
    <div className="flex flex-wrap justify-center gap-2 max-w-xs">
      {["Home", "Education", "Retirement", "Freedom"].map((g) => (
        <span key={g} className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-cream">{g}</span>
      ))}
      <span className="rounded-full border border-dashed border-navy/40 px-4 py-2 text-sm text-navy/50 line-through">Commission</span>
    </div>
  );
}

const differences: StackItem[] = [
  { us: "We check your portfolio every market day", them: "Checked when there's something to sell", visual: <DaysVisual /> },
  { us: "We flag drift the day it happens", them: "Slow, manual approvals delay the decision", visual: <DriftVisual /> },
  { us: "Every change, explained in plain words", them: "Forty-page reports with old data", visual: <MessageVisual /> },
  { us: "Your goals decide. Not a commission.", them: "Product targets drive the advice", visual: <GoalsVisual /> },
];

const steps = [
  ["Talk to us", "A free 30-minute call. We listen first."],
  ["Get your plan", "Hidden risks, overlaps, and a plan built for your goals."],
  ["We watch, you live", "Daily checks. A short note when anything changes."],
];

const audiences = [
  ["Founders", "Balance beyond your own company."],
  ["CXOs", "ESOPs, bonuses, and no time to manage them."],
  ["Doctors", "Strong income, very little free time."],
  ["Business families", "This generation and the next."],
];

const team = [
  ["Rajesh Choudhary", "Founder"],
  ["Shubham Singh", "Business Head (Non-Advisory), Business Development & Operations"],
  ["Drishti Thakar", "Research & Operations Associate"],
  ["Vedant Singh", "Independent Tech & Systems Consultant"],
  ["Priyanka Choudhary", "Legal Consultant"],
];

const faqs = [
  ["Is the first review really free?", "Yes. A one-to-one call on what you hold today. No fee, no obligation."],
  ["Do I have to move my investments?", "No. We review your portfolio wherever it sits today. [Add how onboarding works if they choose a plan.]"],
  ["How does Wealthzy get paid?", "[Explain your fee model in one or two plain sentences.]"],
  ["Is there a minimum investment?", "[Add minimum, or say there isn't one.]"],
  ["How is my data kept safe?", "It's encrypted and used only to build and look after your plan. We never sell your data."],
  ["What if I want to stop?", "[Explain notice period or exit terms in plain words.]"],
];

const insights = [
  ["Markets", "The market just fell. Should you do anything?"],
  ["Tax", "Five tax moves to check before 31 March"],
  ["Planning", "Twelve funds. Diversified, or just cluttered?"],
];

function Tick({ className = "text-terra" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`mt-0.5 shrink-0 ${className}`} aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <SmoothScroll>
      <BookingProvider bookingUrl={process.env.NEXT_PUBLIC_BOOKING_URL} calLink={process.env.NEXT_PUBLIC_CAL_LINK}>
        <div className="bg-cream text-navy font-sans">
          <LandingHeader />

          <main id="top">
            {/* ---------- Hero with floating finance pieces ---------- */}
            <Hero />

            {/* ---------- Early access ---------- */}
            <section id="early-access" className="bg-sand/50 text-navy py-16 sm:py-24 lg:py-32">
              <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.05fr] items-center`}>
                <Reveal>
                  <p className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white/60 px-3 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-terra-deep">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terra opacity-60 motion-reduce:hidden" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-terra-deep" />
                    </span>
                    Launching soon
                  </p>
                  <h2 className={`mt-5 ${title}`}>
                    Be first in line
                    {" "}<br className="hidden sm:block" />
                    when we open.
                  </h2>
                  <p className="mt-5 max-w-md text-lg text-navy/60">
                    Join the early access list. We&apos;ll let you know the day Wealthzy opens, before anyone else.
                  </p>
                  <ul className="mt-8 grid gap-3 text-navy/75">
                    {["First to get a slot when we open", "A launch-day note from the team", "No spam. Leave the list anytime"].map((t) => (
                      <li key={t} className="flex items-center gap-3">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-terra-deep text-xs font-bold">✓</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.1}>
                  <EarlyAccessForm />
                </Reveal>
              </div>
            </section>

            {/* ---------- Services band ---------- */}
            <section aria-label="What a Wealthzy plan covers" className="bg-sand text-navy border-y border-navy/10 py-5">
              <Marquee
                items={[
                  "Goal planning",
                  "Asset allocation",
                  "Daily portfolio checks",
                  "Tax-efficient investing",
                  "Rebalancing",
                  "ESOP planning",
                  "Retirement planning",
                  "Succession planning",
                ]}
              />
            </section>

            {/* ---------- Toolkit: small advisory widgets ---------- */}
            <section className="bg-cream py-16 sm:py-24 lg:py-32">
              <div className={wrap}>
                <Reveal className="flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className={`${kicker} text-terra-deep`}>Inside every plan</p>
                    <h2 className={`mt-4 ${title}`}>
                      Everything your money needs.
                      {" "}<br className="hidden sm:block" />
                      In one plan.
                    </h2>
                  </div>
                  <p className="max-w-xs text-navy/60">Checked every market day. Explained the day anything changes.</p>
                </Reveal>
                <div
                  data-lenis-prevent-touch
                  className="mt-10 sm:mt-14 -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:grid sm:gap-5 sm:overflow-visible sm:pb-0 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {[RiskWidget, GoalWidget, RebalanceWidget, OverlapWidget].map((W, i) => (
                    <Reveal key={i} delay={i * 0.1} className="h-full w-[82%] shrink-0 snap-center sm:w-auto">
                      <W />
                    </Reveal>
                  ))}
                </div>
                <p className="mt-6 text-xs text-navy/45">
                  <span className="sm:hidden">Swipe to see more. </span>Illustrative examples, not client data.
                </p>
              </div>
            </section>

            {/* ---------- Manifesto (scroll-filled) ---------- */}
            <section className="bg-sand/50 text-navy py-20 sm:py-28 lg:py-44">
              <div className={`${wrap} max-w-5xl`}>
                <TypewriterText
                  className="text-[1.65rem] sm:text-4xl lg:text-[3.25rem] font-semibold leading-[1.2] tracking-tight"
                  text="Most wealth management in India is sold, not planned. A dozen funds you can't explain. Calls when there's something to sell, silence when markets fall. You're not the problem. The model is."
                />
                <Reveal className="mt-12 flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-navy text-cream font-bold">W</span>
                  <div>
                    <p className="font-semibold">Rajesh Choudhary</p>
                    <p className="text-sm text-navy/55">Founder, Wealthzy</p>
                  </div>
                </Reveal>
              </div>
            </section>

            {/* ---------- How we're different (stacked cards) ---------- */}
            <section className="relative bg-cream text-navy pb-16 sm:pb-24 lg:pb-32">
              <PromiseLine />
              <div className={wrap}>
                <Reveal>
                  <h2 className={`${title} text-center !text-4xl sm:!text-6xl lg:!text-7xl`}>
                    How Wealthzy does
                    {" "}<br className="hidden sm:block" />
                    things differently
                  </h2>
                </Reveal>
                <div className="mt-16 max-w-5xl mx-auto">
                  <StackCards items={differences} />
                </div>
              </div>
            </section>

            {/* ---------- How it works ---------- */}
            <section id="how-it-works" className="bg-sand/50 py-16 sm:py-24 lg:py-36">
              <div className={wrap}>
                <Reveal>
                  <p className={`${kicker} text-terra-deep`}>How it works</p>
                  <h2 className={`mt-4 ${title}`}>
                    Three steps.
                    {" "}<br className="hidden sm:block" />
                    One clear plan.
                  </h2>
                </Reveal>
                <ol className="mt-10 sm:mt-16 grid gap-px overflow-hidden rounded-3xl bg-navy/10 md:grid-cols-3">
                  {steps.map(([t, d], i) => (
                    <Reveal as="li" key={t} delay={i * 0.12} className="bg-cream p-6 sm:p-8 lg:p-10 grid grid-cols-[auto_1fr] gap-x-5 md:block">
                      <span className="row-span-2 text-4xl sm:text-6xl font-semibold tracking-tight text-terra">0{i + 1}</span>
                      <h3 className="md:mt-8 text-xl sm:text-2xl font-semibold tracking-tight">{t}</h3>
                      <p className="mt-1 md:mt-2 text-navy/60">{d}</p>
                    </Reveal>
                  ))}
                </ol>
                <Reveal className="mt-10">
                  <BookButton arrow>Start with step one</BookButton>
                </Reveal>
              </div>
            </section>

            {/* ---------- Sample update ---------- */}
            <section className="bg-cream py-16 sm:py-24 lg:py-36">
              <div className={`${wrap} grid gap-14 lg:grid-cols-2 items-center`}>
                <Reveal>
                  <h2 className={title}>
                    No forty-page report.
                    {" "}<br className="hidden sm:block" />
                    <span className="text-terra-deep">Just this.</span>
                  </h2>
                  <p className="mt-6 max-w-md text-lg text-navy/60">What you hear from us when markets move.</p>
                </Reveal>
                <Reveal delay={0.15} y={40}>
                  <figure className="mx-auto max-w-md rounded-[28px] bg-white p-6 shadow-[0_30px_60px_-20px_rgba(30,32,45,0.25)]">
                    <div className="flex items-center gap-3 border-b border-navy/10 pb-4">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-sm font-bold text-sand">W</span>
                      <div>
                        <p className="text-sm font-semibold">Wealthzy update</p>
                        <p className="text-xs text-navy/45">Illustrative example</p>
                      </div>
                    </div>
                    <blockquote className="mt-5 rounded-2xl rounded-tl-sm bg-cream p-5 leading-relaxed">
                      Markets fell sharply today. Your equity share is still inside its target range, so nothing changes in
                      your plan. Your emergency fund and goal for [goal] are untouched. We&apos;ll check again tomorrow
                      morning.
                    </blockquote>
                  </figure>
                </Reveal>
              </div>
            </section>

            {/* ---------- Solutions ---------- */}
            <section id="plans" className="bg-sand/50 text-navy py-16 sm:py-24 lg:py-36">
              <div className={wrap}>
                <Reveal>
                  <h2 className={title}>
                    How Wealthzy
                    {" "}<br className="hidden sm:block" />
                    can help you
                  </h2>
                </Reveal>
                <div className="mt-16 grid gap-6 lg:grid-cols-2">
                  <Reveal className="rounded-[28px] bg-white border border-navy/10 p-8 lg:p-12 flex flex-col">
                    <p className={`${kicker} text-terra-deep`}>Already investing</p>
                    <h3 className="mt-4 text-3xl lg:text-4xl font-semibold tracking-tight">
                      Fix what you have
                      {" "}<br className="hidden sm:block" />
                      before you add more
                    </h3>
                    <ul className="mt-8 space-y-4 text-navy/75">
                      {["Compare it with the market today", "Find hidden risks and overlapping funds", "Ask anything on a free 1-to-1 call"].map((t) => (
                        <li key={t} className="flex gap-3"><Tick className="text-terra" />{t}</li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-10">
                      <BookButton arrow>Review my portfolio</BookButton>
                    </div>
                  </Reveal>
                  <Reveal delay={0.12} className="rounded-[28px] bg-sand border border-navy/10 text-navy p-8 lg:p-12 flex flex-col">
                    <p className={`${kicker} text-navy/60`}>Ready for a full plan</p>
                    <h3 className="mt-4 text-3xl lg:text-4xl font-semibold tracking-tight">
                      Managed plans built
                      {" "}<br className="hidden sm:block" />
                      around your goal
                    </h3>
                    <ul className="mt-8 space-y-4 text-navy/75">
                      {["Growth, income, or protection", "Equity, debt, gold and global assets", "Rebalanced as markets and life move"].map((t) => (
                        <li key={t} className="flex gap-3"><Tick className="text-navy" />{t}</li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-10">
                      <BookButton arrow>Talk to us</BookButton>
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>

            {/* ---------- Who we work with ---------- */}
            <section className="bg-cream py-16 sm:py-24 lg:py-36">
              <div className={wrap}>
                <Reveal>
                  <h2 className={title}>
                    Built for people too busy
                    {" "}<br className="hidden sm:block" />
                    to watch markets all day.
                  </h2>
                </Reveal>
                <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {audiences.map(([who, what], i) => (
                    <Reveal key={who} delay={i * 0.08} className="group rounded-3xl border border-navy/10 p-7 bg-white transition-colors duration-500 hover:bg-sand/40 hover:border-terra">
                      <p className="text-2xl font-semibold tracking-tight">{who}</p>
                      <p className="mt-3 text-navy/60">{what}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            {/* ---------- Team ---------- */}
            <section id="team" className="bg-sand/50 py-16 sm:py-24 lg:py-36">
              <div className={wrap}>
                <Reveal>
                  <h2 className={title}>
                    Meet the people
                    {" "}<br className="hidden sm:block" />
                    behind your plan
                  </h2>
                </Reveal>
                <div className="mt-10 sm:mt-16 grid gap-4 sm:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                  {team.map(([name, role], i) => (
                    <Reveal key={name} delay={i * 0.08} className="rounded-3xl bg-cream p-4 sm:p-5 flex flex-col">
                      {/* Photo slot: swap for <Image src="/team/..." /> when photos are ready. */}
                      <div className="aspect-[4/5] rounded-2xl bg-sand/50 grid place-items-center text-navy/35 text-xs">Photo</div>
                      <div className="mt-4 flex flex-1 flex-col justify-end">
                        <p className="text-xs sm:text-sm font-semibold text-terra-deep text-pretty">{role}</p>
                        <p className="mt-1 text-base sm:text-lg font-semibold tracking-tight">{name}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>

                <Reveal className="mt-6 rounded-[28px] bg-white border border-navy/10 text-navy p-8 lg:p-12 grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
                  <h3 className="text-3xl lg:text-4xl font-semibold tracking-tight">
                    One dedicated partner
                    {" "}<br className="hidden sm:block" />
                    who knows your story
                  </h3>
                  <ul className="space-y-4 text-navy/75">
                    {["Understands your goals first", "Builds the plan around you", "Keeps you updated, always"].map((t) => (
                      <li key={t} className="flex gap-3"><Tick className="text-terra" />{t}</li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </section>

            {/* ---------- FAQ ---------- */}
            <section id="faq" className="bg-cream py-16 sm:py-24 lg:py-36">
              <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.4fr]`}>
                <Reveal>
                  <h2 className={title}>
                    Questions,
                    {" "}<br className="hidden sm:block" />
                    answered.
                  </h2>
                  <p className="mt-6 text-navy/60">Still unsure? Ask us on the call.</p>
                </Reveal>
                <Reveal delay={0.1} className="divide-y divide-navy/15 border-y border-navy/15">
                  {faqs.map(([q, a]) => (
                    <details key={q} className="group py-6">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                        {q}
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-navy/20 text-lg transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                      </summary>
                      <p className="mt-3 pr-12 text-navy/65">{a}</p>
                    </details>
                  ))}
                </Reveal>
              </div>
            </section>

            {/* ---------- Insights ---------- */}
            <section id="insights" className="bg-sand/50 py-16 sm:py-24 lg:py-36">
              <div className={wrap}>
                <Reveal className="flex flex-wrap items-end justify-between gap-6">
                  <h2 className={title}>Insights for you</h2>
                  <span className="text-sm font-semibold text-terra-deep">Read all insights →</span>
                </Reveal>
                <div className="mt-12 grid gap-6 md:grid-cols-3">
                  {insights.map(([tag, t], i) => (
                    <Reveal key={tag} delay={i * 0.1} className="group rounded-3xl bg-white border border-navy/10 text-navy p-6 sm:p-7 min-h-44 sm:min-h-64 hover:border-terra flex flex-col justify-between transition-transform duration-500 hover:-translate-y-1">
                      <p className={`${kicker} text-terra-deep`}>{tag}</p>
                      <h3 className="text-2xl font-semibold leading-snug tracking-tight">{t}</h3>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            {/* ---------- Final CTA ---------- */}
            <section className="relative overflow-hidden bg-cream text-navy py-20 sm:py-28 lg:py-44 text-center">
              <div className={`${wrap} relative z-10`}>
                <Reveal>
                  <h2 className="text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-[-0.02em] text-balance">
                    You&apos;re building your future.
                    {" "}<br className="hidden sm:block" />
                    <span className="text-terra-deep">We&apos;ll make sure your money keeps up.</span>
                  </h2>
                  <p className="mt-6 text-lg text-navy/60">A free review of the portfolio you already have. One call.</p>
                  <BookButton arrow className="mt-10 !px-8 !py-4 !text-base">
                    Book my free review
                  </BookButton>
                </Reveal>
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute -top-[55%] left-1/2 h-[90%] w-[140%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(234,191,159,0.5),transparent)]" />
            </section>

            {/* ---------- Newsletter ---------- */}
            <section className="bg-sand py-16 lg:py-20">
              <div className={`${wrap} grid gap-8 lg:grid-cols-2 items-center`}>
                <Reveal>
                  <p className={`${kicker} text-navy/60`}>The Wealthzy Letter</p>
                  <h2 className="mt-3 text-3xl lg:text-4xl font-semibold tracking-tight">
                    One email a week. Only the stories that matter to your money.
                  </h2>
                </Reveal>
                <Reveal delay={0.1}>
                  <NewsletterForm />
                </Reveal>
              </div>
            </section>
          </main>

          <ChatWidget />

          {/* ---------- Footer ---------- */}
          <footer className="bg-sand/50 text-navy/75 border-t border-navy/10">
            <div className={`${wrap} py-14`}>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <Logo />
                  <p className="mt-2 text-sm">Wealth management that&apos;s planned, not sold.</p>
                </div>
                <BookButton arrow>Book a call</BookButton>
              </div>
              <ul className="mt-12 grid gap-6 border-y border-navy/10 py-8 text-sm sm:grid-cols-3">
                <li><p className="font-semibold text-navy">Registered</p><p className="mt-1">[SEBI registration type and number]</p></li>
                <li><p className="font-semibold text-navy">Secure and private</p><p className="mt-1">Bank-grade encryption for your data</p></li>
                <li><p className="font-semibold text-navy">Independent</p><p className="mt-1">[Only if true: No commissions from any product provider]</p></li>
              </ul>
              <p className="mt-8 max-w-5xl text-xs leading-relaxed text-navy/50">
                Investments in securities markets are subject to market risks. Read all related documents carefully before
                investing. Registration granted by SEBI and certification from NISM in no way guarantee the performance of
                the intermediary or provide any assurance of returns to investors. [Registered name] · [SEBI registration
                number] · [Registered office address] · [Compliance officer name, email and phone] · [Grievance redressal /
                SCORES link]
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 text-xs text-navy/50">
                <p>© {new Date().getFullYear()} Wealthzy. All rights reserved.</p>
                <a href="/admin" rel="nofollow" className="text-navy/40 underline-offset-4 hover:text-navy hover:underline">
                  Admin
                </a>
              </div>
            </div>
          </footer>
        </div>
      </BookingProvider>
    </SmoothScroll>
  );
}
