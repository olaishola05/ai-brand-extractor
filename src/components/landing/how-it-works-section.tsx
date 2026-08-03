import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { LANDING_HOW_IT_WORKS } from "@/content/landing";

/**
 * Four-step how-it-works band.
 */
export function HowItWorksSection() {
  const { title, steps } = LANDING_HOW_IT_WORKS;

  return (
    <section
      aria-label="How it works"
      className="border-b border-border bg-white"
      id="how-it-works"
    >
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <ScrollReveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {title}
          </h2>
        </ScrollReveal>
        <ol className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {steps.map((step, index) => (
            <ScrollReveal key={step.title} as="li" delayMs={index * 70}>
              <div className="relative h-full rounded-xl border border-border bg-surface p-5 transition-shadow duration-300 hover:shadow-sm sm:p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-base font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
