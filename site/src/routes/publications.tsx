import { createFileRoute, useHydrated, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { PageTitle } from "@/components/site/Chrome";
import { PublicationCard } from "@/components/site/PublicationCard";
import { pageHead, pages, publications, topicLabel, type Topic } from "@/content/site";
import { MarkdownText } from "@/components/site/MarkdownText";

const topics: Topic[] = pages.publications.topics;

export const Route = createFileRoute("/publications")({
  validateSearch: (s: Record<string, unknown>): { topic?: Topic } => {
    const t = s["topic"];
    return typeof t === "string" && (topics as string[]).includes(t) ? { topic: t as Topic } : {};
  },
  head: () => pageHead("publications"),
  component: Publications,
});

function Publications() {
  const search = Route.useSearch();
  // The static build prerenders the unfiltered list; apply ?topic= after hydration so the first client render matches it.
  const hydrated = useHydrated();
  const topic = hydrated ? search.topic : undefined;
  const navigate = useNavigate();
  const list = topic ? publications.filter((p) => p.topic === topic) : publications;
  const years = [...new Set(list.map((p) => p.year))].sort((a, b) => b - a);
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-32">
      <PageTitle eyebrow={pages.publications.eyebrow} title={pages.publications.heading}>
        <MarkdownText>{pages.publications.introduction}</MarkdownText>
      </PageTitle>
        <div className="mb-10 flex flex-wrap gap-2">
          {[undefined, ...topics].map((t) => {
            const active = t === topic;
            return (
              <a key={t ?? "all"} href={t ? `/publications?topic=${t}` : "/publications"} aria-current={active ? "page" : undefined}
                onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); void navigate({ to: "/publications", search: t ? { topic: t } : {} }); }}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"}`}>
                {t ? topicLabel[t] : pages.publications.allLabel}
              </a>
            );
          })}
        </div>
      <motion.div key={topic ?? "all"} initial={{ y: 8 }} animate={{ y: 0 }} transition={{ duration: 0.3 }}>
        {years.map((y) => (
          <section key={y} className="mb-12">
            <h2 className="mb-5 border-b border-border pb-3 font-display text-4xl font-semibold text-foreground">{y}</h2>
            <div className="space-y-5">
              {list.filter((p) => p.year === y).map((p, i) => <PublicationCard key={p.bibkey} p={p} index={i} />)}
            </div>
          </section>
        ))}
      </motion.div>
    </div>
  );
}
