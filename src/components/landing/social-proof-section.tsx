import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { LANDING_SOCIAL_PROOF } from "@/content/landing";

/**
 * Social proof: founder story at launch; testimonial slots and logos when ready.
 */
export function SocialProofSection() {
  const { title, founder, testimonials, logos, logosEmptyLabel } =
    LANDING_SOCIAL_PROOF;

  const published = testimonials.filter((t) => t.published);
  const slots = testimonials.filter((t) => !t.published);
  const quotes = published.length > 0 ? published : slots;

  return (
    <section
      aria-label="Social proof"
      className="border-b border-border bg-white"
      id="social-proof"
    >
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <ScrollReveal>
          <h2 className="max-w-2xl font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {title}
          </h2>
        </ScrollReveal>

        <ScrollReveal delayMs={60}>
          <figure className="mt-8 rounded-xl border border-border bg-surface p-5 sm:mt-10 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              {founder.eyebrow}
            </p>
            <blockquote className="mt-4 text-base leading-relaxed text-navy sm:text-lg">
              {founder.body}
            </blockquote>
            <figcaption className="mt-6 border-t border-border pt-4">
              <p className="text-sm font-semibold text-navy">{founder.name}</p>
              <p className="mt-0.5 text-sm text-muted">{founder.role}</p>
            </figcaption>
          </figure>
        </ScrollReveal>

        <ul className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6">
          {quotes.map((item, index) => (
            <ScrollReveal key={item.id} as="li" delayMs={80 + index * 50}>
              <figure
                className={[
                  "flex h-full flex-col rounded-xl border p-5 sm:p-6",
                  item.published
                    ? "border-border bg-white"
                    : "border-dashed border-border bg-surface/60",
                ].join(" ")}
              >
                {!item.published ? (
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">
                    Template slot
                  </p>
                ) : null}
                <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-4">
                  <p className="text-sm font-semibold text-navy">{item.name}</p>
                  <p className="mt-0.5 text-xs text-muted">{item.role}</p>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </ul>

        <ScrollReveal delayMs={140}>
          <div className="mt-8 sm:mt-10">
            {logos.length > 0 ? (
              <ul
                className="flex flex-wrap items-center justify-center gap-3 sm:gap-6"
                aria-label="Recognized by"
              >
                {logos.map((logo) => (
                  <li
                    key={logo.id}
                    className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-muted"
                  >
                    {logo.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-xs text-muted sm:text-sm">
                {logosEmptyLabel}
              </p>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
