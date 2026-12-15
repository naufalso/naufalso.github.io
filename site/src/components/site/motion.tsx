import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { useHydrated } from "@tanstack/react-router";

/** Keep the server and first browser render identical before reading preferences. */
export function useSiteReducedMotion() {
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  return hydrated && reduced;
}

/**
 * Layout wrapper kept for existing call sites. Sections no longer fade or slide in on scroll:
 * the hero mesh is the page's single motion moment.
 */
export function Reveal({ children, className }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={className}>{children}</div>;
}
