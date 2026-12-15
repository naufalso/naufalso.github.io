import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { pages, profile } from "@/content/site";

const nav = [
  { to: "/", label: pages.navigation.home },
  { to: "/publications", label: pages.navigation.publications },
  { to: "/projects", label: pages.navigation.projects },
  { to: "/cv", label: pages.navigation.cv },
] as const;

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
        <Link to="/" className="shrink-0 font-display text-lg font-semibold tracking-tight text-foreground">
          {/* Initials on phones so all four nav links fit; the full name from sm up. */}
          <span aria-hidden className="sm:hidden">{profile.name.split(" ").map((w) => w[0]).join("")}</span>
          <span className="sr-only sm:not-sr-only">{profile.name}</span>
        </Link>
        <nav className="flex min-w-0 items-center gap-1 overflow-x-auto text-[0.9375rem]">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true, includeSearch: false }}
              className="relative isolate shrink-0 rounded-md px-2 py-2 text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground sm:px-3">
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-md bg-secondary" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                  {n.label}
                </>
              )}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 text-sm text-muted-foreground sm:px-8 lg:flex-row lg:items-start lg:justify-between">
        <p suppressHydrationWarning>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
        <div className="flex max-w-xl flex-wrap gap-x-4 gap-y-2 lg:justify-end">
          {profile.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-primary">{s.label}</a>)}
        </div>
      </div>
    </footer>
  );
}

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-12">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">{title}</h1>
      {children && <div className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{children}</div>}
    </div>
  );
}
