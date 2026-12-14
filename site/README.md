# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Editing content

Edit `src/content/publications.bib` for publications and the Markdown files in [`src/content`](src/content/README.md) for the biography, news, projects, academic service, CV timeline and page text. The guide explains each file and how to add records; no layout changes are required.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Deploying to GitHub Pages

The `deploy` workflow (`.github/workflows/deploy.yml`) builds this folder as static HTML and publishes `.output/public` to the `gh-pages` branch. To reproduce it locally:

```sh
bun install --frozen-lockfile
bun run test
STATIC_EXPORT=1 bun run build   # writes .output/public/<route>/index.html
```

Images and the CV PDFs are served from `public/assets/`, so their `https://naufalso.github.io/assets/...` URLs keep working. When you add a route, also add it to `staticRoutes` in `vite.config.ts` and to `public/sitemap.xml`.
