import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { PageTitle } from "@/components/site/Chrome";
import { MarkdownText } from "@/components/site/MarkdownText";
import { Reveal } from "@/components/site/motion";
import { PublicationCard } from "@/components/site/PublicationCard";
import { dissertation, pageHead, pages } from "@/content/site";

export const Route = createFileRoute("/dissertation")({
  head: () => pageHead("dissertation"),
  component: Dissertation,
});

function Dissertation() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-32">
      <PageTitle eyebrow={pages.dissertation.eyebrow} title={pages.dissertation.heading} />
      <Reveal className="mb-12 rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold leading-snug text-foreground sm:text-3xl">{dissertation.title}</h2>
        <p className="mt-3 text-base text-muted-foreground">{dissertation.details}</p>
        <a href={dissertation.fullText.href} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
          {dissertation.fullText.label} <ExternalLink className="size-3" />
        </a>
      </Reveal>
      <section aria-labelledby="abstract" className="mb-14">
        <h2 id="abstract" className="mb-5 border-b border-border pb-3 font-display text-2xl font-semibold text-foreground">Abstract</h2>
        <div className="academic-prose space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <MarkdownText>{dissertation.abstract}</MarkdownText>
        </div>
      </section>
      <section aria-labelledby="related">
        <h2 id="related" className="mb-5 border-b border-border pb-3 font-display text-2xl font-semibold text-foreground">{dissertation.relatedHeading}</h2>
        <div className="space-y-5">
          {dissertation.relatedPublications.map((p, i) => <PublicationCard key={p.bibkey} p={p} index={i} />)}
        </div>
      </section>
    </div>
  );
}
