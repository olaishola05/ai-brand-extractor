"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type Phase = "messy" | "shift" | "clean";

/**
 * Signature landing moment: messy interview answer → clean brand doc.
 * One quiet loop; static final frame if reduced motion.
 */
export function HeroPreview() {
  const [phase, setPhase] = useState<Phase>("clean");
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setReduced(true);
      setPhase("clean");
      return;
    }

    setReduced(false);
    setPhase("messy");

    const timers: ReturnType<typeof setTimeout>[] = [];
    let cancelled = false;

    const runCycle = () => {
      if (cancelled) return;
      setPhase("messy");
      timers.push(
        setTimeout(() => {
          if (!cancelled) setPhase("shift");
        }, 2200),
      );
      timers.push(
        setTimeout(() => {
          if (!cancelled) setPhase("clean");
        }, 3200),
      );
      timers.push(
        setTimeout(() => {
          if (!cancelled) runCycle();
        }, 7000),
      );
    };

    runCycle();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div
      className="hero-preview rounded-xl border border-border bg-surface p-4 shadow-sm sm:p-6"
      aria-label="Product preview"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">
          Product preview
        </p>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-muted ring-1 ring-border">
          3 free · 8 paid
        </span>
      </div>

      <div className="relative mt-4 min-h-[200px]">
        {/* Messy interview panel */}
        <div
          className={[
            "hero-preview-panel absolute inset-0 rounded-lg border border-border bg-white p-4",
            phase === "messy"
              ? "hero-preview-panel--in"
              : phase === "shift"
                ? "hero-preview-panel--out"
                : "hero-preview-panel--hidden",
            reduced ? "hero-preview-panel--hidden" : "",
          ].join(" ")}
          aria-hidden={phase === "clean" || reduced}
        >
          <p className="text-xs text-muted">Interview answer</p>
          <div className="mt-3 space-y-2">
            <p className="hero-preview-line text-sm text-navy/80">
              we help operators? content every week kinda messy still figuring
              audience…
            </p>
            <p className="hero-preview-line hero-preview-line--delay text-sm text-navy/50">
              voice is direct I think · not corporate · need docs for AI tools
            </p>
          </div>
          <div className="mt-4 flex gap-1.5" aria-hidden>
            <span className="h-1.5 w-8 animate-pulse rounded-full bg-border" />
            <span className="h-1.5 w-12 animate-pulse rounded-full bg-border" />
            <span className="h-1.5 w-6 animate-pulse rounded-full bg-border" />
          </div>
        </div>

        {/* Clean doc panel */}
        <div
          className={[
            "hero-preview-panel absolute inset-0 rounded-lg border border-primary/25 bg-white p-4 ring-1 ring-primary/10",
            phase === "clean" || reduced
              ? "hero-preview-panel--in"
              : phase === "shift"
                ? "hero-preview-panel--in hero-preview-panel--rise"
                : "hero-preview-panel--hidden",
          ].join(" ")}
        >
          <p className="text-xs font-medium text-primary">Brand foundation.md</p>
          <p className="mt-3 text-sm font-medium text-navy">
            Positioning, audience, and promise in one AI-ready document.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-muted">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Who you serve
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              What you promise
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Ready for Claude &amp; Cursor
            </li>
          </ul>
        </div>
      </div>

      {!reduced && (
        <p className="mt-3 text-center text-[11px] text-muted" aria-hidden>
          {phase === "messy" && "Capturing your answers…"}
          {phase === "shift" && "Shaping your system…"}
          {phase === "clean" && "Brand docs, ready to use"}
        </p>
      )}
    </div>
  );
}
