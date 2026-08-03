"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FREE_CTA, LANDING_NAV, ROUTES } from "@/content/landing";
import { SITE_NAME } from "@/lib/site";

/**
 * Marketing header: sticky top bar with subtle scroll polish.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "site-header sticky top-0 z-40 border-b bg-white/90 backdrop-blur-md",
        scrolled
          ? "border-border shadow-sm"
          : "border-transparent shadow-none",
      ].join(" ")}
    >
      <div
        className={[
          "mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 transition-[height] duration-200 ease-out sm:gap-4 sm:px-6",
          scrolled ? "h-12" : "h-14",
        ].join(" ")}
      >
        <Link
          href={ROUTES.home}
          className="min-w-0 shrink truncate text-sm font-semibold tracking-tight text-navy"
        >
          {SITE_NAME}
        </Link>
        <nav
          aria-label="Primary"
          className="flex shrink-0 items-center justify-end gap-1 text-sm sm:gap-3"
        >
          <Link
            href={LANDING_NAV.pricing.href}
            className="inline-flex min-h-11 items-center px-2 text-muted hover:text-navy sm:min-h-0 sm:px-0"
          >
            {LANDING_NAV.pricing.label}
          </Link>
          <Link
            href={LANDING_NAV.login.href}
            className="hidden min-h-11 items-center px-2 text-muted hover:text-navy sm:inline-flex sm:min-h-0 sm:px-0"
          >
            {LANDING_NAV.login.label}
          </Link>
          <Link
            href={FREE_CTA.href}
            className="hidden text-muted hover:text-navy md:inline"
          >
            {FREE_CTA.label}
          </Link>
          <Link
            href={LANDING_NAV.primaryCta.href}
            aria-label={LANDING_NAV.primaryCta.label}
            className="cta-lift inline-flex h-10 min-h-11 max-w-[10.5rem] items-center truncate rounded-md bg-primary px-2.5 text-xs font-medium text-white shadow-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-9 sm:min-h-0 sm:max-w-none sm:px-3 sm:text-sm"
            title={LANDING_NAV.primaryCta.label}
          >
            <span className="truncate sm:hidden" aria-hidden>
              Get full, $49
            </span>
            <span className="hidden sm:inline">
              {LANDING_NAV.primaryCta.label}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
