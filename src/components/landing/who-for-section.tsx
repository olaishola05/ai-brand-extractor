import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { LANDING_WHO_FOR } from "@/content/landing";

/**
 * Three audience cards.
 */
export function WhoForSection() {
  const { title, audiences } = LANDING_WHO_FOR;

  return (
    <section
      aria-label="Who it is for"
      className="border-b border-border bg-white"
      id="who-it-is-for"
    >
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <ScrollReveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {title}
          </h2>
        </ScrollReveal>
        <ul className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3 sm:gap-6">
          {audiences.map((audience, index) => (
            <ScrollReveal key={audience.title} as="li" delayMs={index * 70}>
              <div className="h-full rounded-xl border border-border bg-surface p-5 transition-shadow duration-300 hover:shadow-sm sm:p-6">
                <h3 className="text-lg font-semibold text-navy">
                  {audience.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {audience.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
