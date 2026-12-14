import { describe, expect, it } from "vitest";

import { service } from "@/content/site";

// The reviewer and program-committee roles are one combined entry, with the
// year ranges taken from the CV.
describe("Service content", () => {
  it("keeps one combined reviewer / PC entry with per-venue year ranges", () => {
    const combined = service.find((s) => s.role === "Reviewer / PC Member");

    expect(combined?.detail).toContain("CVPR (2023–2026)");
    expect(combined?.detail).toContain("ICCV (2023, 2025)");
    expect(combined?.detail).toContain("AAAI 2026");
    expect(combined?.detail).toContain("IJCV, Special Issue on Robust Vision (2022)");
    expect(combined?.detail).toContain("AAAI 2026 (PC, main and AI Alignment tracks)");
    expect(combined?.years).toBe("2022 - now");
  });

  it("lists the area chair and outstanding reviewer years", () => {
    expect(service.find((s) => s.role === "Area Chair")?.years).toBe("2026 - 2027");
    expect(service.find((s) => s.role === "Outstanding Reviewer")?.years).toBe("2023, 2026");
  });

  it("has no separate program committee or reviewer entry", () => {
    expect(service.map((s) => s.role)).toEqual(["Area Chair", "Outstanding Reviewer", "Reviewer / PC Member"]);
  });
});
