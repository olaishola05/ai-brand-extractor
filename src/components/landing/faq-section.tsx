import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { LANDING_FAQ } from "@/content/landing";

/**
 * Accessible FAQ using native disclosure widgets (no client JS required).
 */
export function FaqSection() {
  return (
    <section
      aria-label="FAQ"
      className="border-b border-border bg-white"
      id="faq"
    >
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <ScrollReveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            FAQ
          </h2>
          <p className="mt-3 text-sm text-muted">
            Straight answers before you start a free or paid session.
          </p>
        </ScrollReveal>
        <ScrollReveal delayMs={80}>
          <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-surface sm:mt-10">
            {LANDING_FAQ.map((item) => (
              <details
                key={item.question}
                className="group px-4 py-1 open:bg-white sm:px-5"
              >
                <summary className="cursor-pointer list-none py-4 text-left text-sm font-semibold text-navy marker:content-none transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                  <span className="flex min-h-11 items-start justify-between gap-4 sm:min-h-0">
                    <span>{item.question}</span>
                    <span
                      aria-hidden
                      className="mt-0.5 shrink-0 text-muted transition-transform duration-200 ease-out group-open:rotate-45"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="faq-answer pb-4 text-sm leading-relaxed text-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
