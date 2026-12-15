# Editing site content

Personal content lives in the Markdown files in this folder, except publications, which use `publications.bib`. The pages and animations do not need to be edited.

| File | What to edit |
| --- | --- |
| `profile.md` | Name, position, location, photo, rotating research interests (shown in the hero), CV downloads, dissertation and social links. `statement` is a one-sentence summary that is currently unused |
| `about.md` | Biography; write normal Markdown below the second `---` line |
| `directions.md` | Research directions and their related papers |
| `stats.md` | The four home-page numbers and labels |
| `news.md` | News dates, announcements and links |
| `publications.bib` | Full BibTeX citations, topics, abstracts, logos and paper links |
| `projects.md` | Project names, descriptions, images and links |
| `service.md` | Academic service roles, year ranges and details |
| `cv.md` | Complete CV sections: general information, education, research and work experience, academic service, honors and awards, and skills |
| `topics.md` | Display names of research categories |
| `pages.md` | Navigation labels, page headings, introductions, section titles, buttons and search/social descriptions |

## Structured records

The text between the two `---` lines is YAML front matter. Keep its field names and indentation. A line starting with `-` begins a new record; copy a complete existing record to add another. Records appear in file order (publications are grouped by year automatically).

For example, add a news item at the top of `news.md`:

```yaml
---
- date: "Dec 10, 2026"
  text: "Your announcement goes here."
  href: "https://example.org/your-announcement"
# Keep the other news records below this one.
---
```

Quote dates and year ranges to keep them as text. Quote text containing `: ` or `#`. Use `|-` for longer text:

```yaml
  abstract: |-
    The first line of the abstract.
    The next line belongs to the same abstract.
```

Use numbers without quotes for statistics `value`. An optional statistic `note` adds a short highlighted line, such as `5 as first or co-first author`. Valid topic keys are `security`, `multimodal`, `robustness` and `engineering`; publication filters are listed in `pages.md`. Use complete URLs for images and external links. The optional service field `wide: true` makes an entry span the row; omit it for a regular entry.

## Publications: editable BibTeX

`publications.bib` is the only source for the publication list on both the home and Publications pages. Add or edit a BibTeX entry, save, and the site updates. All entries are grouped by year on the Publications page. Set `selected = {1}`, `selected = {2}`, and so on to choose and order the home-page selection; omit `selected` for papers shown only on the Publications page.

```bibtex
@inproceedings{uniqueCitationKey,
  title = {Your Paper Title},
  author = {Suryanto, Naufal and Doe, Jane},
  booktitle = {Full Conference Name},
  year = {2027},
  venue = {CVPR},
  topic = {multimodal},
  logo = {https://example.org/conference-logo.png},
  abstract = {The abstract goes here.},
  url = {https://example.org/paper},
  code = {https://github.com/example/project},
  website = {https://example.org/project}
}
```

Keep citation keys unique. Standard citation fields include `title`, `author`, `booktitle` or `journal`, `year`, `pages`, `month`, `doi`, `url`, and `note`. Separate authors with `and`; use `Family, Given` or `Given Family`. Full author lists are shown. A note such as `Equal contribution: Pengfei Li and Naufal Suryanto` marks those names with an asterisk.

Site fields are `venue` (short displayed label), `topic`, `logo`, optional `abstract`, and optional `selected` (home-page order). If `venue` is omitted, `booktitle` or `journal` is displayed. Topic and logo are required. Omit `abstract` when the source has none; the page will not show an empty abstract button. Optional URL fields `arxiv`, `openreview`, `paper`, `html`, `pdf`, `code`, and `website` create the matching links; `url` creates a Paper link unless it duplicates another link, and `doi` creates a DOI link. Use complete image and link URLs. Put text in braces and separate fields with commas; nested braces such as `{LLM}` protect capitalization in citations and are removed for display.

There is no separate publication Markdown file to synchronize. Existing page ranges, contribution notes and full author lists were retained from the original site's citations. Custom site fields are ignored by standard BibTeX styles.

## Complete CV

Each record in `cv.md` is a section with a `heading`, `facts` (label/value pairs), and `entries`. Each entry has `when`, `what`, and `details` (a list); `where` and `location` are optional. Keep empty lists as `[]`. Copy a complete entry to add education, work, service, or an award. All section headings and descriptions remain editable without changing the page.

This is a one-time content sync from the original personal site, not an automatic connection. Future edits belong in these Markdown files and `publications.bib`.

## Markdown prose

`about.md` supports paragraphs, **bold**, *italics*, lists and `[link text](https://example.org)`. The publication and project introductions in `pages.md` also support Markdown. Raw HTML is not rendered. Descriptions inside structured records remain plain text.

## Applying edits

Run `bun run dev` in `site/` to preview edits locally. Push to `master` to publish: the deploy workflow tests, builds and deploys the site in about two minutes, and a content error fails the build before anything goes live. Content is packaged with the site; it does not require a login, database or separate content service.

`site.ts` is only the typed adapter. `markdown.ts` validates front matter and `bibtex.ts` reads citations; invalid fields report their source file rather than silently hiding records.
