# Site

The app behind [naufalso.github.io](https://naufalso.github.io). See the [repository README](../README.md) for an overview, the editing table and deployment.

## Editing content

Page content lives in [`src/content`](src/content/README.md): Markdown files with YAML front matter, plus `publications.bib` for publications. The guide explains each file and how to add records; no layout changes are needed.

## Commands

```sh
bun install                      # install dependencies (Bun 1.4+)
bun run dev                      # http://localhost:8080 with hot reload (add --host 127.0.0.1 if IPv6 is unavailable)
bun run test                     # Vitest: content, BibTeX and routing tests
STATIC_EXPORT=1 bun run build    # static pages in .output/public, as deployed
```

`bun run build` without `STATIC_EXPORT=1` produces the Cloudflare Worker build that Lovable uses. GitHub Pages needs the static export.

## Where things are

| Path | Purpose |
| --- | --- |
| `src/routes/` | One file per page. `__root.tsx` holds the document shell, shared metadata and fonts |
| `src/components/site/` | Header, footer, publication card, hero mesh and motion helpers |
| `src/components/ui/` | shadcn/ui primitives |
| `src/content/site.ts` | Reads and validates the content files; page metadata (`pageHead`) and structured data |
| `src/styles.css` | Color tokens, fonts and shared utilities. The site is dark-only |
| `public/` | Served as is: `assets/img`, `assets/pdf`, `sitemap.xml`, `robots.txt`, `404.html`, `news/` redirect |
| `vite.config.ts` | Build config; `staticRoutes` lists the pages prerendered for GitHub Pages |

When you add a route, add its path to `staticRoutes` in `vite.config.ts` and to `public/sitemap.xml`.

## Origin

The app was generated with [Lovable](https://lovable.dev) in [animated-personal-portfolio](https://github.com/naufalso/animated-personal-portfolio) and copied here. It has diverged since (static export, SEO metadata, the dissertation page and later design changes), so edit it here rather than in Lovable. `AGENTS.md` keeps the project's conventions for coding agents.
