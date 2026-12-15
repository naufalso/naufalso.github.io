import { z } from "zod";
import { readMarkdown } from "./markdown";
import { readPublicationsBibtex } from "./bibtex";
import profileSource from "./profile.md?raw";
import directionsSource from "./directions.md?raw";
import statsSource from "./stats.md?raw";
import newsSource from "./news.md?raw";
import publicationsSource from "./publications.bib?raw";
import projectsSource from "./projects.md?raw";
import topicsSource from "./topics.md?raw";
import serviceSource from "./service.md?raw";
import aboutSource from "./about.md?raw";
import cvSource from "./cv.md?raw";
import pagesSource from "./pages.md?raw";
import dissertationSource from "./dissertation.md?raw";

const text = z.string().min(1);
const linkSchema = z.object({ label: text, href: z.url() });
const topicSchema = z.enum(["security", "multimodal", "robustness", "engineering"]);
export type Link = z.infer<typeof linkSchema>;
export type Topic = z.infer<typeof topicSchema>;

export const profile = readMarkdown(profileSource, z.object({
  name: text, role: text, location: text, statement: text, photo: z.url(),
  taglines: z.array(text).min(1), cvFull: z.url(), cvOnePage: z.url(),
  dissertation: z.url(), socials: z.array(linkSchema),
}), "profile.md").data;

export const directions = readMarkdown(directionsSource, z.array(z.object({
  topic: topicSchema, title: text, text, items: z.array(text),
})), "directions.md").data;

export const stats = readMarkdown(statsSource, z.array(z.object({
  value: z.number().nonnegative(), suffix: z.string(), label: text, note: text.optional(),
})), "stats.md").data;

export const news = readMarkdown(newsSource, z.array(z.object({
  date: text, text, href: z.url().optional(),
})), "news.md").data;

const publicationSchema = z.object({
  title: text, authors: text, venue: text, year: z.number().int(), topic: topicSchema,
  logo: z.url(), abstract: text.optional(), links: z.array(linkSchema), bibkey: text,
  selected: z.number().int().nonnegative(),
});
export type Publication = z.infer<typeof publicationSchema>;
export const publications = (() => {
  const result = z.array(publicationSchema).safeParse(readPublicationsBibtex(publicationsSource));
  if (!result.success) throw new Error(`publications.bib: invalid publication fields. ${result.error.message}`);
  return result.data;
})();
export const selectedPublications = publications.filter((paper) => paper.selected > 0).sort((a, b) => a.selected - b.selected);

const projectSchema = z.object({
  name: text, subtitle: text, meta: text, text, image: z.url().optional(), images: z.array(z.url()).optional(),
  topic: topicSchema, links: z.array(linkSchema),
});
export type Project = z.infer<typeof projectSchema>;
export const projects = readMarkdown(projectsSource, z.array(projectSchema), "projects.md").data;

export const topicLabel = readMarkdown(topicsSource, z.object({
  security: text, multimodal: text, robustness: text, engineering: text,
}), "topics.md").data;

const serviceSchema = z.object({ role: text, detail: text, years: text, wide: z.boolean().optional() });
export type Service = z.infer<typeof serviceSchema>;
export const service = readMarkdown(serviceSource, z.array(serviceSchema), "service.md").data;

export const about = readMarkdown(aboutSource, z.object({}), "about.md").body;
const cvEntrySchema = z.object({
  when: text, what: text, where: text.optional(), location: text.optional(), details: z.array(text),
});
export const cvSections = readMarkdown(cvSource, z.array(z.object({
  heading: text,
  facts: z.array(z.object({ label: text, value: text })),
  entries: z.array(cvEntrySchema),
})), "cv.md").data;

const metadataSchema = z.object({ title: text, description: text, ogDescription: text });
const pageSchema = metadataSchema.extend({ heading: text });
export const pages = readMarkdown(pagesSource, z.object({
  home: metadataSchema.extend({
    researchLink: text, cvLink: text, emailLink: text, moreNews: text, allPublications: text,
    sections: z.object({ about: text, research: text, news: text, publications: text, service: text }),
  }),
  publications: pageSchema.extend({ introduction: text, allLabel: text, topics: z.array(topicSchema).min(1) }),
  projects: pageSchema.extend({ introduction: text }),
  cv: pageSchema.extend({ fullLabel: text, fullDescription: text, shortLabel: text, shortDescription: text }),
  dissertation: pageSchema,
  navigation: z.object({ home: text, publications: text, projects: text, cv: text }),
}), "pages.md").data;

const dissertationSource_ = readMarkdown(dissertationSource, z.object({
  title: text, details: text, fullText: linkSchema, relatedHeading: text, related: z.array(text),
}), "dissertation.md");
export const dissertation = {
  ...dissertationSource_.data,
  abstract: dissertationSource_.body,
  relatedPublications: dissertationSource_.data.related.map((key) => {
    const paper = publications.find((p) => p.bibkey === key);
    if (!paper) throw new Error(`dissertation.md: no publication with citation key "${key}"`);
    return paper;
  }),
};

/** Public address of the site; used for canonical links, Open Graph URLs and structured data. */
export const siteUrl = "https://naufalso.github.io";
const pagePaths = { home: "/", publications: "/publications/", projects: "/projects/", cv: "/cv/", dissertation: "/dissertation/" } as const;
export type PageKey = keyof typeof pagePaths;

function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${siteUrl}/`,
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      url: `${siteUrl}/`,
      image: profile.photo,
      jobTitle: "Postdoctoral Fellow",
      worksFor: { "@type": "Organization", name: "Khalifa University" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Pusan National University" },
      knowsAbout: profile.taglines,
      sameAs: profile.socials.map((s) => s.href).filter((href) => href.startsWith("https://")),
    },
  };
}

export function pageHead(page: PageKey) {
  const content = pages[page];
  const url = `${siteUrl}${pagePaths[page]}`;
  return {
    links: [{ rel: "canonical", href: url }],
    ...(page === "home" ? { scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd()) }] } : {}),
    meta: [
      { property: "og:url", content: url },
      { title: content.title },
      { name: "description", content: content.description },
      { property: "og:title", content: content.title },
      { property: "og:description", content: content.ogDescription },
      { property: "og:type", content: page === "home" ? "profile" : "website" },
      { name: "twitter:card", content: page === "home" ? "summary_large_image" : "summary" },
      ...(page === "home" && profile.photo.startsWith("https://") ? [
        { property: "og:image", content: profile.photo },
        { name: "twitter:image", content: profile.photo },
      ] : []),
    ],
  };
}
