import Link from "next/link";
import { CONTACT_EMAIL, ROUTES, SOCIAL_LINKS } from "@/content/landing";
import { SITE_NAME } from "@/lib/site";

const FOOTER_LINKS = [
  { href: ROUTES.privacy, label: "Privacy" },
  { href: ROUTES.terms, label: "Terms" },
  { href: ROUTES.refund, label: "Refund" },
  { href: ROUTES.contactMailto, label: "Contact", external: true },
] as const;

/**
 * Marketing footer: legal routes, contact mailto, live social links only.
 */
export function SiteFooter() {
  const liveSocial = SOCIAL_LINKS.filter((link) => link.href.length > 0);

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-8 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-navy">{SITE_NAME}</p>
          <p className="mt-1 text-xs text-muted">{CONTACT_EMAIL}</p>
          {liveSocial.length > 0 ? (
            <nav
              aria-label="Social"
              className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm"
            >
              {liveSocial.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-muted underline-offset-4 hover:text-navy hover:underline sm:min-h-0"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
        <nav
          aria-label="Legal"
          className="flex flex-wrap gap-x-4 gap-y-1 text-sm"
        >
          {FOOTER_LINKS.map((link) =>
            "external" in link && link.external ? (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-muted underline-offset-4 hover:text-navy hover:underline sm:min-h-0"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-muted underline-offset-4 hover:text-navy hover:underline sm:min-h-0"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
}
