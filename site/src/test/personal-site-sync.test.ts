import { describe, expect, it } from "vitest";
import { cvSections, news, profile, projects, publications, selectedPublications } from "@/content/site";

describe("Personal-site content sync", () => {
  it("includes every source citation in source order, including the oldest papers", () => {
    expect(publications.map((paper) => paper.bibkey)).toEqual([
      "li2026kalibench", "li2026safire", "alansari2026sparrow", "zhang2026reasonclip", "suryanto2026redsage",
      "Suryanto_2025_IEEACCESS", "Pratama_2024_Sensors", "Suryanto_2024_WISA", "Prihatno_2023_WISA",
      "Huong_2023_SOICT", "Suryanto_2023_ICCV", "wardhani2023trend", "Prihatno_2023_AplSci",
      "Suryanto_2022_adversarialwall", "Suryanto_2022_CVPR", "Yongsu_2021_Sensors",
      "Suryanto_2020_distributed_blackbox", "Yongsu_2020_WISA", "Suryanto_2020_CCSW", "kics-2019", "suryanto2019OCF", "Suryanto_2017_IES",
    ]);
    expect(publications.map((paper) => paper.year)).toEqual([2026, 2026, 2026, 2026, 2026, 2025, 2024, 2024, 2023, 2023, 2023, 2023, 2023, 2022, 2022, 2021, 2020, 2020, 2020, 2019, 2019, 2017]);
  });

  it("retains the original five-paper homepage selection rather than displaying all papers there", () => {
    expect(selectedPublications.map((paper) => paper.bibkey)).toEqual(["li2026kalibench", "alansari2026sparrow", "suryanto2026redsage", "Suryanto_2023_ICCV", "Suryanto_2022_CVPR"]);
    expect(publications.find((paper) => paper.bibkey === "li2026safire")?.selected).toBe(0);
  });

  it("retains complete authors for the four citations without visible source BibTeX", () => {
    expect(publications.find((paper) => paper.bibkey === "wardhani2023trend")?.authors).toBe("Rini Wisnu Wardhani, Dedy Septono Catur Putranto, Thi-Thu-Huong Le, Yustus-Eko Oktian, Uk Jo, Aji Teguh Prihatno, Naufal Suryanto, Howon Kim");
    expect(publications.find((paper) => paper.bibkey === "Suryanto_2022_adversarialwall")?.authors).toBe("Naufal Suryanto, Harashta Tatimma Larasati, Yongsu Kim, Howon Kim");
    expect(publications.find((paper) => paper.bibkey === "kics-2019")?.authors).toBe("Ismail, Naufal Suryanto, Hyeongon Kim, Shinwook Heo, Howon Kim");
    expect(publications.find((paper) => paper.bibkey === "suryanto2019OCF")?.authors).toBe("Naufal Suryanto, Ismail, Harashta Tatimma Larasati, Shinwook Heo, Howon Kim");
  });

  it("includes all education, work, service, award and skill records from the CV", () => {
    expect(cvSections.map((section) => [section.facts.length, section.entries.length])).toEqual([[5, 0], [0, 3], [0, 7], [0, 3], [0, 6], [3, 0]]);
    const entries = cvSections.flatMap((section) => section.entries);
    expect(entries.find((entry) => entry.what === "PhD in Computer Engineering")?.when).toBe("2019 - 2024");
    expect(entries.find((entry) => entry.what === "PhD in Computer Engineering")?.details).toContain("GPA: 4.29 / 4.5");
    expect(entries.find((entry) => entry.what === "Software Developer (Java)")?.when).toBe("2017 - 2018");
    expect(entries.find((entry) => entry.what === "Robotics Researcher")?.when).toBe("2014 - 2017");
    expect(entries.find((entry) => entry.what === "Reviewer and Program Committee Member")?.details).toContain("Journals: IJCV, Special Issue on Robust Vision (2022)");
  });

  it("includes the older news archive and the three omitted research projects", () => {
    expect(news.map((item) => item.date)).toEqual(["Sep 24, 2026", "Aug 20, 2026", "Jun 18, 2026", "Feb 21, 2026", "Jan 26, 2026", "May 19, 2025", "Mar 1, 2024", "Feb 23, 2024", "Dec 26, 2023", "Sep 29, 2023"]);
    expect(projects.map((project) => project.name)).toEqual(["RedSage", "KaliBench", "Cipher", "SPARROW", "ReasonCLIP-58M", "SAFIRE", "ACTIVE", "DTA", "Cityscape-Adverse", "Adversarial Manhole", "MUFKO", "EROS"]);
    expect(projects.find((project) => project.name === "SAFIRE")?.images).toHaveLength(4);
    expect(profile.socials.find((link) => link.label === "ORCID")?.href).toBe("https://orcid.org/0000-0002-0396-5938");
    expect(profile.socials.find((link) => link.label === "DBLP")?.href).toBe("https://dblp.org/orcid/0000-0002-0396-5938");
  });
});