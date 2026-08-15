import { describe, expect, it } from "vitest";
import { getPalaceInterpretation } from "./palace-interpretations";

describe("palace interpretations", () => {
  it("provides complete, safety-aware content for all twelve palaces", () => {
    for (let index = 1; index <= 12; index += 1) {
      const result = getPalaceInterpretation(`palace-${index}`);
      expect(result.summary.length).toBeGreaterThan(30);
      expect(result.strengths.length).toBeGreaterThanOrEqual(3);
      expect(result.cautions.length).toBeGreaterThanOrEqual(2);
      expect(result.reflection).toMatch(/\?$/);
    }
  });
});
