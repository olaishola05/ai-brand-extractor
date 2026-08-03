import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { LANDING_PROBLEM } from "@/content/landing";

/**
 * Three pain points — marketing problem band.
 */
export function ProblemSection() {
  const { title, points } = LANDING_PROBLEM;

  return (
    <section
      aria-label="Problem"
      className="border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <ScrollReveal>
          <h2 className="max-w-2xl font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {title}
          </h2>
        </ScrollReveal>
        <ul className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3 sm:gap-6">
          {points.map((point, index) => (
            <ScrollReveal key={point.title} as="li" delayMs={index * 70}>
              <div className="h-full rounded-xl border border-border bg-white p-5 transition-shadow duration-300 hover:shadow-sm sm:p-6">
                <h3 className="text-lg font-semibold text-navy">{point.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {point.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
