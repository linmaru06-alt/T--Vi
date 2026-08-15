import { describe, expect, it } from "vitest";
import { birthProfileIdSchema, birthProfileSchema } from "./schemas";

const validInput = {
  schemaVersion: 1 as const,
  displayName: " Lá số của tôi ",
  relation: "self" as const,
  birthDate: "1990-05-21",
  calendarType: "solar" as const,
  birthTime: "08:30",
  timeAccuracy: "exact" as const,
  gender: "female" as const,
  birthPlace: " Hà Nội ",
  timezone: "Asia/Ho_Chi_Minh",
};

describe("birthProfileSchema", () => {
  it("normalizes a valid profile", () => {
    expect(birthProfileSchema.parse(validInput)).toMatchObject({
      displayName: "Lá số của tôi",
      birthPlace: "Hà Nội",
      birthTime: "08:30",
    });
  });

  it("clears birth time when accuracy is unknown", () => {
    const result = birthProfileSchema.parse({ ...validInput, timeAccuracy: "unknown", birthTime: "08:30" });
    expect(result.birthTime).toBe("");
  });

  it("requires a valid time unless it is unknown", () => {
    expect(birthProfileSchema.safeParse({ ...validInput, birthTime: "25:90" }).success).toBe(false);
  });

  it("rejects unsupported timezones and malformed ids", () => {
    expect(birthProfileSchema.safeParse({ ...validInput, timezone: "GMT+7 Vietnam" }).success).toBe(false);
    expect(birthProfileIdSchema.safeParse("profile-1").success).toBe(false);
  });
});
