export default function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10 py-12 lg:py-20">
      <p className="text-xs uppercase tracking-widest font-semibold text-muted">Legal</p>
      <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mt-2">{title}</h1>
      <p className="mt-3 text-xs text-muted">Last updated {updated}</p>
      <div className="mt-10 space-y-8">
        {sections.map((s) => (
          <section key={s.heading} className="border-t border-borderline pt-6">
            <h2 className="font-serif text-2xl text-charcoal">{s.heading}</h2>
            <p className="mt-2 text-sm text-charcoal-secondary font-light leading-relaxed">{s.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
