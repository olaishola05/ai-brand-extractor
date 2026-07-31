import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

/**
 * Minimal marketing header. Full nav (pricing, login, CTAs) lands in Phase 2.
 */
export function SiteHeader() {
  return (
    <header className="border-b border-border bg-white">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-navy"
        >
          {SITE_NAME}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-4 text-sm">
          <Link href="/#pricing" className="text-muted hover:text-navy">
            Pricing
          </Link>
          <Link href="/login" className="text-muted hover:text-navy">
            Log in
          </Link>
        </nav>
      </div>
    </header>
  );
}
