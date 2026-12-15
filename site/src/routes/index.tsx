import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, MapPin, Pause, Play } from "lucide-react";
import { HeroMesh } from "@/components/site/HeroMesh";
import { CountUp, RiseIn, SplitName, useSiteReducedMotion } from "@/components/site/motion";
import { PublicationCard } from "@/components/site/PublicationCard";
import { about, directions, news, pageHead, pages, profile, selectedPublications, service, stats } from "@/content/site";
import { MarkdownText } from "@/components/site/MarkdownText";

export const Route = createFileRoute("/")({
  head: () => pageHead("home"),
  component: Index,
});

function RotatingTagline() {
  const reduce = useSiteReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % profile.taglines.length), 2600);
    return () => clearInterval(t);
  }, [reduce, paused]);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:inline-flex">
      <span className="relative inline-flex min-h-14 min-w-0 items-center overflow-hidden font-display text-xl italic text-highlight sm:min-h-9 sm:text-2xl">
        {/* initial={false}: the first tagline is visible in the server HTML; only later rotations fade in. */}
        <AnimatePresence initial={false} mode="wait">
          <motion.span key={i} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.3 }} className="block">
            {profile.taglines[i]}
          </motion.span>
        </AnimatePresence>
      </span>
      {!reduce && (
        <button onClick={() => setPaused(!paused)} aria-label={paused ? "Play tagline" : "Pause tagline"} className="shrink-0 rounded-full border border-border p-1.5 text-muted-foreground hover:text-foreground">
          {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        </button>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/60 pt-14">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-65"><HeroMesh /></div>
      <div aria-hidden className="absolute inset-0 bg-hero-vignette" />
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-20 sm:px-8 md:min-h-[620px] md:grid-cols-[minmax(0,1fr)_20rem] md:gap-16 md:py-24">
        <div className="min-w-0">
          <motion.p initial={{ x: -8 }} animate={{ x: 0 }} transition={{ duration: 0.4 }} className="max-w-lg text-base font-medium leading-relaxed tracking-wide text-primary">
            {profile.role}
          </motion.p>
          <h1 className="mt-5 max-w-2xl font-display text-5xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            <SplitName text={profile.name} />
          </h1>
          <motion.div initial={{ y: 8 }} animate={{ y: 0 }} transition={{ duration: 0.4 }} className="mt-5">
            <RotatingTagline />
          </motion.div>
          <motion.div initial={{ y: 8 }} animate={{ y: 0 }} transition={{ duration: 0.4 }} className="mt-8 flex flex-wrap gap-3">
            <Link to="/publications" className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              {pages.home.researchLink} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href={profile.cvFull} className="inline-flex items-center rounded-lg border border-border bg-background/40 px-5 py-3 text-base font-medium text-foreground transition-colors hover:border-primary">
              {pages.home.cvLink}
            </a>
          </motion.div>
        </div>
        <motion.div initial={{ y: 12 }} animate={{ y: 0 }} transition={{ duration: 0.6 }} className="relative mx-auto size-60 md:size-80">
          <div aria-hidden className="absolute -inset-3 rounded-full border border-primary/20" />
          <div className="absolute inset-0 overflow-hidden rounded-full border border-border">
            <img src={profile.photo} alt={`Photo of ${profile.name}`} fetchPriority="high" width={280} height={280} className="size-full object-cover" />
          </div>
          <span className="absolute -bottom-2 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground">
            <MapPin className="size-3 text-highlight" /> {profile.location}
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function SectionHead({ k, title }: { k: string; title: string }) {
  return (
    <RiseIn className="mb-8 flex items-center gap-4">
      <span className="font-mono text-xs text-primary">{k}</span>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }} className="h-px flex-1 origin-left bg-border" />
    </RiseIn>
  );
}

function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  return (
    <ol ref={ref} className="relative ml-2 space-y-8 pl-8">
      <span aria-hidden className="absolute left-0 top-0 h-full w-px bg-border" />
      <motion.span aria-hidden style={{ scaleY: scrollYProgress }} className="absolute left-0 top-0 h-full w-px origin-top bg-linear-to-b from-primary to-highlight" />
      {news.map((n, i) => (
        <motion.li key={n.date} initial={{ y: 12 }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.4, delay: i * 0.03 }} className="relative max-w-4xl">
          <motion.span aria-hidden initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: 0.2 }} className="absolute -left-[37px] top-1.5 size-3 rounded-full border-2 border-primary bg-background" />
          <p className="font-mono text-sm uppercase tracking-wider text-muted-foreground">{n.date}</p>
          {n.href ? <a href={n.href} target="_blank" rel="noreferrer" className="mt-1 block text-base leading-relaxed text-foreground transition-colors hover:text-primary">{n.text}</a> : <p className="mt-1 text-base leading-relaxed text-foreground">{n.text}</p>}
        </motion.li>
      ))}
    </ol>
  );
}

function Index() {
  return (
    <>
      <Hero />

      <section className="site-section">
        <SectionHead k="01" title={pages.home.sections.about} />
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <RiseIn className="academic-prose min-w-0 text-base leading-[1.8] text-muted-foreground sm:text-lg">
            <MarkdownText>{about}</MarkdownText>
          </RiseIn>
          <div role="group" aria-label="Research at a glance" className="grid auto-rows-fr grid-cols-2 gap-3 self-start">
            {stats.map((s, i) => (
              <RiseIn key={s.label} delay={i * 0.06} className="rounded-xl border border-border bg-card/60 p-5">
                <p className="font-display text-4xl font-semibold leading-tight text-foreground"><CountUp to={s.value} suffix={s.suffix} /></p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{s.label}</p>
                {s.note && <p className="mt-3 border-t border-primary/20 pt-3 text-sm font-medium leading-relaxed text-primary">{s.note}</p>}
              </RiseIn>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <SectionHead k="02" title={pages.home.sections.research} />
        <div className="grid gap-6 md:grid-cols-3">
          {directions.map((d, i) => (
            <RiseIn key={d.title} delay={i * 0.12}>
              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="relative h-full rounded-xl border border-border bg-card/60 p-6 transition-colors hover:border-primary/40">
                <h3 className="font-display text-xl font-semibold text-foreground">{d.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{d.text}</p>
                <ul className="mt-5 space-y-2 text-base text-primary">
                  {d.items.map((it) => <li key={it}>→ {it}</li>)}
                </ul>
              </motion.div>
            </RiseIn>
          ))}
        </div>
      </section>

      {/* id="news" is a stable anchor: the old /news/ archive URL redirects here (public/news/index.html). */}
      <section id="news" className="site-section overflow-x-clip">
        <SectionHead k="03" title={pages.home.sections.news} />
        <Timeline />
      </section>

      <section className="site-section">
        <SectionHead k="04" title={pages.home.sections.publications} />
        <div className="space-y-5">
          {selectedPublications.map((p, i) => <PublicationCard key={p.bibkey} p={p} index={i} />)}
        </div>
        <RiseIn className="mt-8">
          <Link to="/publications" className="group inline-flex items-center gap-2 text-primary">{pages.home.allPublications} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link>
        </RiseIn>
      </section>

      <section className="site-section">
        <SectionHead k="05" title={pages.home.sections.service} />
        <RiseIn className="grid gap-4 sm:grid-cols-2">
          {service.map((s) => (
            <div key={s.role} className={`rounded-xl border border-border bg-card/60 p-6${s.wide ? " sm:col-span-2" : ""}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="font-display text-lg font-semibold text-foreground">{s.role}</p>
                <span className="shrink-0 font-mono text-sm text-primary">{s.years}</span>
              </div>
              <p className="mt-1 text-base leading-relaxed text-muted-foreground">{s.detail}</p>
            </div>
          ))}
        </RiseIn>
      </section>
    </>
  );
}
