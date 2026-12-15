import bibtex from "bibtex-parse-js";

const clean = (value: string) => value.replace(/[{}]/g, "").replace(/\s+/g, " ").trim();

function authorName(value: string) {
  const parts = clean(value).split(",").map((part) => part.trim());
  if (parts.length === 2) return `${parts[1]} ${parts[0]}`;
  if (parts.length === 3) return `${parts[2]} ${parts[0]} ${parts[1]}`;
  return parts[0] ?? "";
}

/** Standard citation fields and custom site fields share one editable source. */
export function readPublicationsBibtex(source: string) {
  try {
    const seen = new Set<string>();
    const entries = bibtex.toJSON(source).filter((entry) => entry.entryTags && !["comment", "preamble", "string"].includes(entry.entryType.toLowerCase()));
    return entries.map((entry) => {
      const key = entry.citationKey;
      if (!key) throw new Error("A citation key is required.");
      if (seen.has(key)) throw new Error(`Duplicate citation key: ${key}`);
      seen.add(key);
      const fields = Object.fromEntries(Object.entries(entry.entryTags ?? {}).map(([name, value]) => [name.toLowerCase(), value]));
      const required = (name: string) => {
        const value = fields[name];
        if (!value?.trim()) throw new Error(`${key}: missing ${name}`);
        return value;
      };
      const authors = required("author").split(/\s+and\s+/).map(authorName);
      const equalContribution = fields["note"]?.match(/Equal contribution:\s*(.*)/i)?.[1];
      const displayAuthors = authors.map((name) => equalContribution?.includes(name) ? `${name}*` : name);
      const venue = fields["venue"] ?? fields["booktitle"] ?? fields["journal"];
      if (!venue) throw new Error(`${key}: missing venue, booktitle or journal`);
      const links: { label: string; href: string }[] = [];
      for (const [field, label] of [["arxiv", "arXiv"], ["openreview", "OpenReview"], ["paper", "Paper"], ["html", "HTML"], ["pdf", "PDF"], ["code", "Code"], ["website", "Website"], ["doi", "DOI"]]) {
        if (!field || !label) continue;
        const value = fields[field];
        if (value) links.push({ label, href: field === "doi" && !value.startsWith("https://") ? `https://doi.org/${value}` : value });
      }
      const url = fields["url"];
      if (url && !links.some((link) => link.href === url)) links.unshift({ label: "Paper", href: url });
      return {
        bibkey: key, title: clean(required("title")), authors: displayAuthors.join(", "),
        venue: clean(venue), year: Number(required("year")),
        topic: required("topic"), logo: required("logo"),
        ...(fields["abstract"] ? { abstract: clean(fields["abstract"]) } : {}), links,
        selected: Number(fields["selected"] ?? 0),
      };
    });
  } catch (error) {
    throw new Error(`publications.bib: ${error instanceof Error ? error.message : String(error)}`);
  }
}