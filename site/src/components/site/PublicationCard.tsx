import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import type { Publication } from "@/content/site";
import { Button } from "@/components/ui/button";

export function PublicationCard({ p, index }: { p: Publication; index: number }) {
  const [open, setOpen] = useState(false);
  const authors = p.authors.split("Naufal Suryanto");
  return (
    <motion.article
      layout
      initial={{ y: 12 }}
      whileInView={{ y: 0 }}
      exit={{ y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 5) * 0.07 }}
      className="group relative grid grid-cols-1 items-start gap-5 rounded-xl border border-border bg-card/60 p-5 transition-colors hover:border-primary/40 sm:grid-cols-[96px_minmax(0,1fr)] sm:p-6"
    >
      <motion.div
        initial={{ y: 6 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
        className="flex h-16 w-24 items-center justify-center rounded-lg bg-logo-surface p-2 sm:w-full"
      >
        <img src={p.logo} alt={`${p.venue} logo`} loading="lazy" className="max-h-full max-w-full object-contain" />
      </motion.div>
      <div className="min-w-0">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
          <span>{p.venue} {p.year}</span>
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-foreground">{p.title}</h3>
        <p className="mt-2 text-base leading-relaxed text-muted-foreground">
          {authors[0]}{authors.length > 1 && <><span className="font-semibold text-foreground">Naufal Suryanto</span>{authors[1]}</>}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {p.abstract && <Button variant="outline" size="sm" onClick={() => setOpen(!open)} aria-expanded={open} className="h-auto gap-1 rounded-full px-3 py-1 text-xs hover:border-primary hover:text-primary">
            Abstract <motion.span animate={{ rotate: open ? 180 : 0 }}><ChevronDown className="size-3" /></motion.span>
          </Button>}
          {p.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
              {l.label} <ExternalLink className="size-3" />
            </a>
          ))}
        </div>
        <AnimatePresence initial={false}>
          {open && p.abstract && (
            <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden text-base leading-relaxed text-muted-foreground">
              <span className="block pt-3">{p.abstract}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
