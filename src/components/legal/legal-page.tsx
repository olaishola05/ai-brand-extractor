import Link from "next/link";
import type { LegalDoc } from "@/content/legal";
import { ROUTES } from "@/content/landing";

type LegalPageProps = {
  doc: LegalDoc;
};

/**
 * Shared shell for privacy, terms, and refund draft pages.
 */
export function LegalPage({ doc }: LegalPageProps) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <p className="text-sm text-muted">
        <Link href={ROUTES.home} className="text-primary hover:underline">
          Home
        </Link>
        <span aria-hidden className="mx-2">
          /
        </span>
        <span>{doc.title}</span>
      </p>

      <header className="mt-6 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          Draft
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          {doc.title}
        </h1>
        <p className="mt-3 text-sm text-muted">
          Last updated: {doc.lastUpdated}. This page is a working draft for
          Version 1 and is not a substitute for legal counsel.
        </p>
      </header>

      <div className="mt-10 space-y-10">
        {doc.sections.map((section) => (
          <section key={section.heading} aria-labelledby={section.heading}>
            <h2
              id={section.heading}
              className="text-lg font-semibold text-navy"
            >
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3">
              {section.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className="text-sm leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
