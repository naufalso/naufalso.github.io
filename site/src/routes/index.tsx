import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { HeroMesh } from "@/components/site/HeroMesh";
import { PublicationCard } from "@/components/site/PublicationCard";
import { about, directions, news, pageHead, pages, profile, selectedPublications, service, stats } from "@/content/site";
import { MarkdownText } from "@/components/site/MarkdownText";

export const Route = createFileRoute("/")({
  head: () => pageHead("home"),
  component: Index,
});

const email = profile.socials.find((s) => s.href.startsWith("mailto:"));
/** News items shown before the "earlier news" disclosure. */
const recentNewsCount = 5;

function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/60 pt-14">
      {/* The cursor-reactive mesh is the page's one motion moment; everything else stays still. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-65"><HeroMesh /></div>
      <div aria-hidden className="absolute inset-0 bg-hero-vignette" />
      <div className="relative mx-auto grid w-full max-w-7xl gap-8 px-6 py-12 sm:px-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12 lg:py-20">
        {/* The photo sits in the same rail as the section titles below, so the page has one left edge for content. */}
        <img
          src={profile.photo}
          alt={`Photo of ${profile.name}`}
          fetchPriority="high"
          width={224}
          height={224}
          className="size-24 rounded-full border border-border object-cover lg:size-56"
        />
        <div className="grid min-w-0 gap-10 wide:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] wide:gap-16">
          <div className="min-w-0">
            <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-primary sm:text-lg">
              {profile.role}, {profile.location}
            </p>
            <p className="mt-6 max-w-[44ch] font-display text-xl leading-snug text-foreground/90 sm:text-2xl">
              {profile.statement}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/publications" className="inline-flex items-center rounded-lg bg-primary px-5 py-2.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                {pages.home.researchLink}
              </Link>
              <a href={profile.cvFull} className="inline-flex items-center rounded-lg border border-border bg-background/40 px-5 py-2.5 text-base font-medium text-foreground transition-colors hover:border-primary">
                {pages.home.cvLink}
              </a>
              {email && (
                <a href={email.href} className="inline-flex items-center rounded-lg border border-border bg-background/40 px-5 py-2.5 text-base font-medium text-foreground transition-colors hover:border-primary">
                  {pages.home.emailLink}
                </a>
              )}
            </div>
          </div>
          {/* The three directions expand the statement next to it; they replace the separate section further down. */}
          <section aria-labelledby="research-title" className="min-w-0 lg:border-t lg:border-border/70 lg:pt-8 wide:border-l wide:border-t-0 wide:pl-10 wide:pt-0">
            <h2 id="research-title" className="text-sm font-semibold text-muted-foreground">{pages.home.sections.research}</h2>
            <ul className="mt-4 divide-y divide-border/70 lg:grid lg:grid-cols-3 lg:gap-10 lg:divide-y-0 wide:block wide:divide-y">
              {directions.map((d) => (
                <li key={d.title} className="py-4 first:pt-0 last:pb-0 lg:py-0 wide:py-4 wide:first:pt-0 wide:last:pb-0">
                  <h3 className="font-display text-lg font-semibold text-foreground">{d.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d.text}</p>
                  <ul className="mt-2 space-y-0.5 text-sm text-primary">{d.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}

/** Section with its title in a left rail on wide screens, stacked above the content on narrow ones. */
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="site-section grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
      {/* Titles stay in view while their section scrolls, so the rail never reads as empty space. */}
      <h2 id={`${id}-title`} className="font-display text-3xl font-semibold tracking-tight text-foreground lg:sticky lg:top-24 lg:self-start lg:text-2xl lg:leading-snug">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function NewsList({ items }: { items: typeof news }) {
  return (
    <ol className="divide-y divide-border/70">
      {items.map((n) => (
        <li key={n.date + n.text} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
          <p className="text-sm tabular-nums text-muted-foreground">{n.date}</p>
          {n.href ? <a href={n.href} target="_blank" rel="noreferrer" className="text-base leading-relaxed text-foreground hover:text-primary">{n.text}</a> : <p className="text-base leading-relaxed text-foreground">{n.text}</p>}
        </li>
      ))}
    </ol>
  );
}

function Index() {
  const recent = news.slice(0, recentNewsCount);
  const earlier = news.slice(recentNewsCount);
  return (
    <>
      <Hero />

      <Section id="about" title={pages.home.sections.about}>
        <div className="grid gap-10 wide:grid-cols-[minmax(0,68ch)_minmax(0,1fr)] wide:gap-16">
        <div className="academic-prose max-w-[68ch] text-base leading-[1.8] text-muted-foreground sm:text-lg">
          <MarkdownText>{about}</MarkdownText>
        </div>
        <dl aria-label="Research at a glance" className="grid grid-cols-2 content-start gap-x-8 gap-y-8 border-t border-border/70 pt-8 sm:grid-cols-4 wide:grid-cols-2 wide:border-l wide:border-t-0 wide:pl-10 wide:pt-1">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-4xl font-semibold leading-none text-foreground">{s.value}{s.suffix}</dd>
              <dd className="mt-2 text-base leading-snug text-muted-foreground">{s.label}</dd>
              {s.note && <dd className="mt-1 text-sm leading-snug text-primary">{s.note}</dd>}
            </div>
          ))}
        </dl>
        </div>
      </Section>

      {/* id="news" is a stable anchor: the old /news/ archive URL redirects here (public/news/index.html). */}
      <Section id="news" title={pages.home.sections.news}>
        <NewsList items={recent} />
        {earlier.length > 0 && (
          <details className="group mt-2 border-t border-border/70 pt-4">
            <summary className="cursor-pointer list-none text-base text-primary hover:underline [&::-webkit-details-marker]:hidden">
              {pages.home.moreNews} ({earlier.length})
            </summary>
            <div className="mt-4"><NewsList items={earlier} /></div>
          </details>
        )}
      </Section>

      <Section id="publications" title={pages.home.sections.publications}>
        <div className="space-y-5">
          {selectedPublications.map((p, i) => <PublicationCard key={p.bibkey} p={p} index={i} />)}
        </div>
        <Link to="/publications" className="mt-6 inline-block text-base text-primary hover:underline">{pages.home.allPublications}</Link>
      </Section>

      <Section id="service" title={pages.home.sections.service}>
        <dl className="divide-y divide-border/70">
          {service.map((s) => (
            <div key={s.role} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6">
              <dt>
                <span className="block font-display text-lg font-semibold text-foreground">{s.role}</span>
                <span className="text-sm tabular-nums text-muted-foreground">{s.years}</span>
              </dt>
              <dd className="text-base leading-relaxed text-muted-foreground sm:pt-0.5">{s.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
