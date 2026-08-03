import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { LANDING_WHAT_YOU_GET } from "@/content/landing";

/**
 * Free 3 docs vs paid 8 docs comparison.
 */
export function WhatYouGetSection() {
  const { title, free, paid } = LANDING_WHAT_YOU_GET;

  return (
    <section
      aria-label="What you get"
      className="border-b border-border bg-surface"
      id="what-you-get"
    >
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <ScrollReveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {title}
          </h2>
        </ScrollReveal>
        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-2">
          <ScrollReveal delayMs={40}>
            <TierDocsCard
              badge={free.title}
              summary={free.summary}
              documents={free.documents}
            />
          </ScrollReveal>
          <ScrollReveal delayMs={110}>
            <TierDocsCard
              badge={paid.title}
              summary={paid.summary}
              documents={paid.documents}
              emphasized
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

type Doc = { id: string; title: string; description: string };

function TierDocsCard({
  badge,
  summary,
  documents,
  emphasized = false,
}: {
  badge: string;
  summary: string;
  documents: readonly Doc[];
  emphasized?: boolean;
}) {
  return (
    <div
      className={
        emphasized
          ? "h-full rounded-xl border border-primary/30 bg-white p-5 ring-1 ring-primary/15 transition-shadow duration-300 hover:shadow-md sm:p-6"
          : "h-full rounded-xl border border-border bg-white p-5 transition-shadow duration-300 hover:shadow-sm sm:p-6"
      }
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">
        {badge}
      </p>
      <p className="mt-2 text-base font-medium text-navy">{summary}</p>
      <ul className="mt-6 space-y-4">
        {documents.map((doc) => (
          <li key={doc.id}>
            <p className="text-sm font-semibold text-navy">{doc.title}</p>
            <p className="mt-1 text-sm text-muted">{doc.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
