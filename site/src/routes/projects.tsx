import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { PageTitle } from "@/components/site/Chrome";
import { pageHead, pages, projects, topicLabel } from "@/content/site";
import { MarkdownText } from "@/components/site/MarkdownText";
import { useSiteReducedMotion } from "@/components/site/motion";

export const Route = createFileRoute("/projects")({
  head: () => pageHead("projects"),
  component: Projects,
});

function Projects() {
  const reduce = useSiteReducedMotion();
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-32">
      <PageTitle eyebrow={pages.projects.eyebrow} title={pages.projects.heading}><MarkdownText>{pages.projects.introduction}</MarkdownText></PageTitle>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article key={p.name}
            initial={reduce ? false : { y: 12 }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? {} : { y: -3 }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card/60 transition-colors hover:border-primary/60">
            {p.image && (
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                {p.images ? <div className="grid size-full grid-cols-2 grid-rows-2">{p.images.map((image, i) => <img key={image} src={image} alt={`${p.name} example ${i + 1}`} loading="lazy" className="size-full min-h-0 object-cover" />)}</div> : <img src={p.image} alt={`${p.name} preview`} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />}
                <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-primary backdrop-blur">{topicLabel[p.topic]}</span>
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <p className="font-mono text-sm text-muted-foreground">{p.meta}</p>
              <h3 className="mt-1 font-display text-xl font-semibold text-foreground">{p.name}</h3>
              <p className="text-base text-highlight">{p.subtitle}</p>
              <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">{p.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground">{l.label} <ExternalLink className="size-3" /></a>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
