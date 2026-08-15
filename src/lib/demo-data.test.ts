import { describe, expect, it } from "vitest";
import { defaultBirthInput, demoPalaces } from "./demo-data";

describe("demo chart contract", () => {
  it("provides exactly twelve unique palaces for the UI shell", () => {
    expect(demoPalaces).toHaveLength(12);
    expect(new Set(demoPalaces.map((palace) => palace.id)).size).toBe(12);
    expect(new Set(demoPalaces.map((palace) => palace.name)).size).toBe(12);
  });

  it("keeps fixture data explicitly versioned", () => {
    expect(defaultBirthInput.schemaVersion).toBe(1);
  });

  it("never exposes an empty star identifier", () => {
    for (const palace of demoPalaces) {
      expect(palace.stars.length).toBeGreaterThan(0);
      for (const star of palace.stars) expect(star.id).not.toBe("");
    }
  });
});
