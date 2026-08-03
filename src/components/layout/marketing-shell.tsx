import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CookieConsent } from "@/components/marketing/cookie-consent";

type MarketingShellProps = {
  children: ReactNode;
};

/**
 * Marketing-mode chrome: header + main + footer + cookie consent.
 * Workbench routes will use a separate layout in later phases.
 */
export function MarketingShell({ children }: MarketingShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <CookieConsent />
    </div>
  );
}
