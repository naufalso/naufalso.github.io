import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { FileDown, FileText } from "lucide-react";
import { PageTitle } from "@/components/site/Chrome";
import { Reveal } from "@/components/site/motion";
import { cvSections, pageHead, pages, profile } from "@/content/site";

export const Route = createFileRoute("/cv")({
  head: () => pageHead("cv"),
  component: Cv,
});

function Cv() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-32">
      <PageTitle eyebrow={pages.cv.eyebrow} title={pages.cv.heading} />
      <div className="mb-14 grid gap-4 sm:grid-cols-2">
        {[{ href: profile.cvFull, label: pages.cv.fullLabel, sub: pages.cv.fullDescription, Icon: FileText }, { href: profile.cvOnePage, label: pages.cv.shortLabel, sub: pages.cv.shortDescription, Icon: FileDown }].map(({ href, label, sub, Icon }, i) => (
          <motion.a key={label} href={href} target="_blank" rel="noreferrer" initial={{ y: 10 }} animate={{ y: 0 }} transition={{ delay: i * 0.1, duration: 0.4 }} whileHover={{ y: -2 }}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-primary">
            <span className="rounded-xl bg-primary/15 p-3 text-primary"><Icon className="size-6" /></span>
            <span><span className="block font-display text-lg font-semibold text-foreground">{label}</span><span className="text-base text-muted-foreground">{sub}</span></span>
          </motion.a>
        ))}
      </div>
      <div className="space-y-12">
        {cvSections.map((section) => (
          <section key={section.heading} aria-label={section.heading}>
            <h2 className="mb-6 border-b border-border pb-3 font-display text-2xl font-semibold text-foreground">{section.heading}</h2>
            {section.facts.length > 0 && <dl className="space-y-4">
              {section.facts.map((fact) => <div key={fact.label} className="grid gap-1 sm:grid-cols-[140px_minmax(0,1fr)]">
                <dt className="font-medium text-foreground">{fact.label}</dt>
                <dd className="min-w-0 text-muted-foreground">{fact.value}</dd>
              </div>)}
            </dl>}
            <div className="space-y-6">
              {section.entries.map((entry, i) => (
                <Reveal key={entry.what + entry.when} delay={(i % 4) * 0.05} className="grid gap-2 border-b border-border pb-6 sm:grid-cols-[140px_minmax(0,1fr)]">
                  <div><p className="font-mono text-sm text-primary">{entry.when}</p>{entry.location && <p className="mt-2 text-xs text-muted-foreground">{entry.location}</p>}</div>
                  <div className="min-w-0">
                    <h3 className="font-medium text-foreground">{entry.what}</h3>
                    {entry.where && <p className="mt-1 text-base text-muted-foreground">{entry.where}</p>}
                    {entry.details.length > 0 && <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
                      {entry.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
