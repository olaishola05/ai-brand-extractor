import Link from "next/link";
import { SITE_NAME, SITE_SIGNATURE } from "@/lib/site";

/**
 * Placeholder home — full landing content is Phase 2.
 */
export default function Home() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-20 text-center">
      <p className="text-sm font-medium tracking-wide text-muted">{SITE_NAME}</p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
        {SITE_SIGNATURE}
      </h1>
      <p className="mt-4 max-w-md text-base text-muted">
        Foundation is ready. The full marketing landing ships in Phase 2.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/free/start"
          className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-white hover:opacity-90"
        >
          Try it free
        </Link>
        <Link
          href="/signup"
          className="inline-flex h-10 items-center rounded-md border border-border bg-white px-4 text-sm font-medium text-navy hover:bg-surface"
        >
          Get the full system, $49
        </Link>
      </div>
    </div>
  );
}
