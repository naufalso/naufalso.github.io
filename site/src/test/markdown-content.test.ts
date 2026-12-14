import { describe, expect, it } from "vitest";
import { z } from "zod";
import { readMarkdown } from "@/content/markdown";
import { cvSections, directions, news, profile, projects, publications, stats } from "@/content/site";

describe("Markdown content", () => {
  it("preserves all existing records through the migration", () => {
    expect(directions).toHaveLength(3);
    expect(news).toHaveLength(10);
    expect(publications).toHaveLength(22);
    expect(projects).toHaveLength(12);
    expect(cvSections).toHaveLength(6);
    expect(stats.map((stat) => stat.value)).toEqual([7, 2, 2, 100]);
    expect(profile.socials.find((link) => link.label === "Scholar")?.href).toBe("https://scholar.google.com/citations?user=vXEPNi4AAAAJ");
    expect(publications.filter((paper) => paper.topic === "security").map((paper) => paper.bibkey)).toEqual(["li2026kalibench", "suryanto2026redsage", "Pratama_2024_Sensors", "Prihatno_2023_WISA", "Huong_2023_SOICT", "Prihatno_2023_AplSci"]);
  });

  it("highlights five first or co-first author papers among seven top-venue papers", () => {
    const topVenueKeys = ["li2026kalibench", "li2026safire", "alansari2026sparrow", "zhang2026reasonclip", "suryanto2026redsage", "Suryanto_2023_ICCV", "Suryanto_2022_CVPR"];
    const leadAuthorKeys = ["li2026kalibench", "alansari2026sparrow", "suryanto2026redsage", "Suryanto_2023_ICCV", "Suryanto_2022_CVPR"];
    expect(topVenueKeys.every((key) => publications.some((paper) => paper.bibkey === key))).toBe(true);
    expect(leadAuthorKeys.every((key) => topVenueKeys.includes(key))).toBe(true);
    expect(leadAuthorKeys).toHaveLength(5);
    expect(stats[0]).toMatchObject({ value: 7, note: "5 as first or co-first author" });
  });

  it("reads edited Markdown front matter and multiline prose without code changes", () => {
    const schema = z.object({ year: z.number().int(), links: z.array(z.object({ href: z.url() })) });
    const result = readMarkdown('---\nyear: 2027\nlinks:\n  - href: https://example.org/paper\n---\n\nUpdated **biography**.\n\nAnother paragraph.\n', schema, "edited.md");
    expect(result.data.year).toBe(2027);
    expect(result.data.links[0]?.href).toBe("https://example.org/paper");
    expect(result.body).toBe("Updated **biography**.\n\nAnother paragraph.");
  });

  it("reports the content file and invalid field", () => {
    expect(() => readMarkdown('---\nyear: "not a number"\n---\n', z.object({ year: z.number() }), "publications.md")).toThrow(/publications\.md: invalid content.*year/s);
    expect(() => readMarkdown("No front matter", z.object({}), "profile.md")).toThrow("profile.md: expected YAML");
  });
});