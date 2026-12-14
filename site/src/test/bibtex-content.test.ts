import { describe, expect, it } from "vitest";
import { readPublicationsBibtex } from "@/content/bibtex";
import { publications } from "@/content/site";
import source from "@/content/publications.bib?raw";

describe("Editable BibTeX publication source", () => {
  it("preserves all 22 citations, complete authors and source links", () => {
    expect(publications).toHaveLength(22);
    const kali = publications.find((paper) => paper.bibkey === "li2026kalibench");
    expect(kali?.authors).toBe("Pengfei Li*, Naufal Suryanto*, Sicheng Zhang, Muzammal Naseer");
    expect(kali?.links.map((link) => link.label)).toEqual(["arXiv", "PDF", "Code", "Website"]);
    expect(publications.find((paper) => paper.bibkey === "suryanto2026redsage")?.title).toBe("RedSage: A Cybersecurity Generalist LLM");
    expect(publications.find((paper) => paper.bibkey === "Suryanto_2023_ICCV")?.topic).toBe("robustness");
    expect(source).toContain("pages = {15305-15314}");
  });

  it("takes title and year edits directly from BibTeX", () => {
    const edited = source.replace("year = {2026}", "year = {2027}").replace("KaliBench: A Fine-Grained", "KaliBench Revised: A Fine-Grained");
    const first = readPublicationsBibtex(edited)[0];
    expect(first?.year).toBe(2027);
    expect(first?.title).toContain("KaliBench Revised:");
  });

  it("supports a new citation without adding the profile owner as an author", () => {
    const entry = '@article{newPaper,title={A {New} Paper},author={Doe, Jane and Smith, John},journal={AI Journal},year={2027},topic={security},logo={https://example.org/logo.png},abstract={A new abstract.},doi={10.1234/example}}';
    const paper = readPublicationsBibtex(entry)[0];
    expect(paper?.authors).toBe("Jane Doe, John Smith");
    expect(paper?.title).toBe("A New Paper");
    expect(paper?.venue).toBe("AI Journal");
    expect(paper?.links).toEqual([{ label: "DOI", href: "https://doi.org/10.1234/example" }]);
  });

  it("rejects duplicate citation keys and missing required fields", () => {
    expect(() => readPublicationsBibtex(source + source)).toThrow("Duplicate citation key: li2026kalibench");
    expect(() => readPublicationsBibtex('@article{incomplete,title={Example}}')).toThrow("publications.bib: incomplete: missing author");
    expect(() => readPublicationsBibtex('@article{broken,title={Oops}')).toThrow("publications.bib:");
  });

  it("does not require or invent an abstract for a source citation without one", () => {
    const paper = readPublicationsBibtex('@article{noAbstract,title={Research},author={Doe, Jane},journal={Journal},year={2024},topic={security},logo={https://example.org/logo.png},html={https://example.org/paper},pdf={https://example.org/paper.pdf}}')[0];
    expect(paper?.abstract).toBeUndefined();
    expect(paper?.links).toEqual([{ label: "HTML", href: "https://example.org/paper" }, { label: "PDF", href: "https://example.org/paper.pdf" }]);
    expect(paper?.selected).toBe(0);
  });
});