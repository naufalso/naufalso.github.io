<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Site data and page copy live in src/content/*.md except publications, which live only in src/content/publications.bib; src/content/site.ts validates and exports them so content edits never touch layout code.
- Parse publication BibTeX with bibtex-parse-js, using standard citation fields plus custom topic, venue, logo, abstract and link fields; one source avoids duplicate metadata and preserves full citations.
- Use the BibTeX `selected` order for home-page papers and optional abstracts; this preserves the source's curated selection without inventing missing content.
- Render the CV from Markdown section records with facts and detailed entries; this keeps the complete CV editable without layout changes.
- Import Markdown as Vite raw text and parse it with browser-safe YAML and Zod; render prose with react-markdown, not raw HTML, to preserve SSR compatibility and safe links.
- Animations use the `motion` package (motion/react) and must respect prefers-reduced-motion.
- Gate render-visible reduced-motion preferences with `useHydrated`; identical initial HTML avoids hydration errors for visitors who disable motion.
- The site is dark-only (`dark` class on <html>); colors come from tokens in src/styles.css.
- Home statistics use a self-aligned, content-sized grid rather than stretching to the biography; long content must not determine decorative card heights.
- Keep home section spacing in the `site-section` utility and biography rhythm in `academic-prose`; shared presentation rules stay independent of editable content.
- Reveal motion keeps prose readable from its initial render and moves whole name words; avoid delayed hidden content, blur, and scroll-fading the introduction.
