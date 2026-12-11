import type { Metadata } from "next";
import ApplyForm from "@/components/ApplyForm";

export const metadata: Metadata = { title: "Apply for Custody" };

export default function ApplyPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-12 lg:py-20 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
      <div>
        <p className="text-xs uppercase tracking-widest font-semibold text-muted">Onboarding</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mt-2 leading-tight">Apply for Custody</h1>
        <p className="mt-4 text-sm text-muted font-light leading-relaxed max-w-md">
          Share a few details about your family and objectives. Everything you submit is kept confidential and reviewed
          only by our partners.
        </p>
        <ul className="mt-8 space-y-3 text-sm text-charcoal-secondary">
          <li className="flex gap-3"><span className="text-accent">—</span>Personal reply from a partner within two business days</li>
          <li className="flex gap-3"><span className="text-accent">—</span>No obligation, no documents required at this stage</li>
          <li className="flex gap-3"><span className="text-accent">—</span>Typical minimum relationship of $25M in investable assets</li>
        </ul>
      </div>
      <div className="p-6 sm:p-10 rounded-3xl bg-surface border border-borderline">
        <ApplyForm />
      </div>
    </section>
  );
}
