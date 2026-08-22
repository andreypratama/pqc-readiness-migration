import { describe, expect, it } from "vitest";
import {
  createDefaultAssessmentState,
  deriveProfileResult,
  calculateK43Score,
  calculateRiskSummary,
  calculateCompletion
} from "../src/utils/assessment.js";

describe("createDefaultAssessmentState", () => {
  it("creates a versioned assessment state with local-first defaults", () => {
    const state = createDefaultAssessmentState();

    expect(state.meta.schemaVersion).toBe(1);
    expect(state.k1.respondents).toEqual([{ name: "", role: "" }]);
    expect(state.systems).toEqual([]);
    expect(state.k5.Kolaborasi).toEqual({ level: "", evidence: "" });
  });
});

describe("deriveProfileResult", () => {
  it("marks urgent adopters when long-term sensitive exposure is present", () => {
    const result = deriveProfileResult({
      4: { answer: "YA" }
    });

    expect(result.label).toBe("Urgent Adopters");
  });

  it("marks regular adopters when all urgency indicators are absent", () => {
    const result = deriveProfileResult({
      1: { answer: "TIDAK" },
      2: { answer: "TIDAK" },
      4: { answer: "TIDAK" },
      5: { answer: "TIDAK" },
      6: { answer: "TIDAK" },
      7: { answer: "TIDAK" },
      8: { answer: "TIDAK" }
    });

    expect(result.label).toBe("Regular Adopter");
  });
});

describe("calculateK43Score", () => {
  it("returns medium effort when five to seven blockers exist", () => {
    const answers = Array.from({ length: 13 }, (_, index) => ({
      answer: index < 6 ? "TIDAK" : "YA"
    }));

    const result = calculateK43Score(answers);

    expect(result.score).toBe(2);
    expect(result.label).toContain("Medium");
  });
});

describe("calculateRiskSummary", () => {
  it("uses the maximum score across K4 sections", () => {
    const result = calculateRiskSummary({
      k41Score: 1,
      k42Score: 3,
      k43Score: 2
    });

    expect(result.score).toBe(3);
    expect(result.recommendation).toContain("Prioritaskan");
  });
});

describe("calculateCompletion", () => {
  it("summarizes core progress across all stages", () => {
    const state = createDefaultAssessmentState();
    state.k1.date = "2026-08-22";
    state.k1.organizationName = "Contoh";
    state.k1.sector = "keuangan";
    state.k1.iiv = "YA";
    state.k21[1] = { answer: "YA" };
    state.systems.push({ id: "SYS-001", name: "A" });
    state.k5.Kolaborasi = { level: "2" };

    const result = calculateCompletion(state);

    expect(result.percent).toBeGreaterThan(0);
    expect(result.sections.find((item) => item.id === "k1").percent).toBe(100);
  });
});
