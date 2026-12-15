# naufalso.github.io

Source of [naufalso.github.io](https://naufalso.github.io), the academic homepage of Naufal Suryanto: publications, projects, CV and news.

[![deploy](https://github.com/naufalso/naufalso.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/naufalso/naufalso.github.io/actions/workflows/deploy.yml)

## Stack

- [TanStack Start](https://tanstack.com/start) with React 19 and TypeScript, prerendered to static HTML
- [Tailwind CSS](https://tailwindcss.com) v4 for styling and [Motion](https://motion.dev) for the hero animation
- Content in Markdown with YAML front matter, validated with [Zod](https://zod.dev); publications in BibTeX
- [Bun](https://bun.sh) for installs, tests ([Vitest](https://vitest.dev)) and builds
- GitHub Actions builds the site and publishes it to the `gh-pages` branch, which GitHub Pages serves

The design started as the Lovable project [animated-personal-portfolio](https://github.com/naufalso/animated-personal-portfolio). This repository holds its own copy, so changes made there do not reach this site unless they are copied over.

## Repository layout

| Path | What it holds |
| --- | --- |
| `site/` | The website: app source, content, static files and tests |
| `site/src/content/` | All page content ([editing guide](site/src/content/README.md)) |
| `site/src/routes/` | One file per page: `/`, `/publications`, `/projects`, `/cv`, `/dissertation` |
| `site/public/` | Files served as is: images and CV PDFs under `assets/`, `sitemap.xml`, `robots.txt`, `404.html`, the `/news/` redirect and the Google Search Console file |
| `.github/workflows/deploy.yml` | Test, build and deploy on every push to `master` |
| Everything else at the root | The previous al-folio (Jekyll) site, kept for reference and no longer built |

## Editing content

Content changes never need layout code. Edit the file, push to `master`, and the site redeploys in about two minutes.

| To change | Edit |
| --- | --- |
| Name, role, photo, rotating research interests, CV links, social links | `site/src/content/profile.md` |
| Biography | `site/src/content/about.md` |
| News | `site/src/content/news.md` (newest first) |
| Publications | `site/src/content/publications.bib` (`selected = {n}` puts a paper on the home page) |
| Projects | `site/src/content/projects.md` (images go in `site/public/assets/img/projects/`) |
| CV page | `site/src/content/cv.md`; the PDFs are in `site/public/assets/pdf/` |
| Research directions, stats, service | `directions.md`, `stats.md`, `service.md` |
| Page titles, descriptions and button labels | `site/src/content/pages.md` |

The [content guide](site/src/content/README.md) explains each field. Invalid content fails the build with the file name, so a typo cannot silently hide a record.

## Local development

You need [Bun](https://bun.sh) 1.4 or later.

```sh
cd site
bun install
bun run dev        # http://localhost:8080 with hot reload (add --host 127.0.0.1 if IPv6 is unavailable)
bun run test       # content and routing tests
```

To build exactly what is deployed and preview it:

```sh
cd site
STATIC_EXPORT=1 bun run build                       # writes .output/public/<route>/index.html
python3 -m http.server 4000 -d .output/public       # then open http://localhost:4000
```

`STATIC_EXPORT=1` switches the build from the default Cloudflare Worker output to prerendered pages for GitHub Pages (see `site/vite.config.ts`). To add a page, create the route in `site/src/routes/`, then add its path to `staticRoutes` in `site/vite.config.ts` and to `site/public/sitemap.xml`.

## Deployment

`.github/workflows/deploy.yml` runs on pushes and pull requests to `master`:

1. Install with `bun install --frozen-lockfile`
2. Run the tests
3. Build with `STATIC_EXPORT=1` and check that every page was written
4. On `master` only, publish `site/.output/public` to `gh-pages`

Pull requests run steps 1 to 3, so a broken build shows up before merging.

## License and credits

The previous version of this site used the [al-folio](https://github.com/alshedivat/al-folio) Jekyll theme. Its files at the repository root remain under al-folio's MIT license (`LICENSE`). Paper figures on the projects page come from the respective papers.
