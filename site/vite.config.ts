// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// STATIC_EXPORT=1 (used by the GitHub Pages workflow) prerenders every route to
// .output/public/<route>/index.html so the site can be served without a server.
// Query-string variants such as /publications?topic=security are not prerendered: they would
// overwrite publications/index.html. The topic filter is applied on the client instead.
const staticExport = process.env["STATIC_EXPORT"] === "1";
// /news/ is not a route: public/news/index.html redirects the old archive URL to /#news.
const staticRoutes = ["/", "/publications", "/projects", "/cv", "/dissertation"];

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(staticExport
      ? {
          prerender: { enabled: true, crawlLinks: false, failOnError: true },
          pages: staticRoutes.map((path) => ({ path, prerender: { enabled: true } })),
        }
      : {}),
  },
});
