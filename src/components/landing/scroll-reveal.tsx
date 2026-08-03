"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { prefersReducedMotion } from "@/lib/motion";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in ms once visible */
  delayMs?: number;
  as?: "div" | "li";
};

/**
 * Fade/slide-in when entering the viewport (once). Instant if reduced motion.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  as = "div",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | HTMLLIElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [allowDelay, setAllowDelay] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      setAllowDelay(false);
      return;
    }

    setAllowDelay(true);
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const style: CSSProperties | undefined =
    visible && delayMs > 0 && allowDelay
      ? { transitionDelay: `${delayMs}ms` }
      : undefined;

  const combined = [
    "scroll-reveal",
    visible ? "scroll-reveal--visible" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (as === "li") {
    return (
      <li
        ref={ref as React.RefObject<HTMLLIElement | null>}
        className={combined}
        style={style}
      >
        {children}
      </li>
    );
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement | null>}
      className={combined}
      style={style}
    >
      {children}
    </div>
  );
}
