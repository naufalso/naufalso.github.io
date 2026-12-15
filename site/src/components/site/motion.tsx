import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useHydrated } from "@tanstack/react-router";

/** Keep the server and first browser render identical before reading preferences. */
export function useSiteReducedMotion() {
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  return hydrated && reduced;
}

/** Plain layout wrapper used by the inner pages; they do not animate on scroll. */
export function Reveal({ children, className }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={className}>{children}</div>;
}

/** Home page only: content rises into place as it scrolls into view. */
export function RiseIn({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useSiteReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { y: 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Counts up to `to` when scrolled into view. The server HTML and the first render hold the real
 * number, so crawlers, link previews and no-JS visitors never see 0. The count only restarts
 * from 0 when the number is still below the fold after hydration, so nothing visibly resets.
 */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useSiteReducedMotion();
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || el.getBoundingClientRect().top < window.innerHeight) {
      setV(to);
      return;
    }
    setV(0);
    let stop: (() => void) | undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      stop = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (n) => setV(Math.round(n)) }).stop;
    });
    io.observe(el);
    return () => { io.disconnect(); stop?.(); };
  }, [to, reduce]);
  return <span ref={ref}>{v}{suffix}</span>;
}

/** Words rise in one after another. Real spaces between them keep the text "First Last" for crawlers. */
export function SplitName({ text }: { text: string }) {
  const reduce = useSiteReducedMotion();
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "0.15em" }}
            animate={{ y: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </>
  );
}
