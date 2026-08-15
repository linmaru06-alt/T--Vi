import { z } from "zod";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

function isCalendarDate(value: string) {
  if (!datePattern.test(value)) return false;
  const [, month, day] = value.split("-").map(Number);
  return month >= 1 && month <= 12 && day >= 1 && day <= 31;
}

function isTimeZone(value: string) {
  try {
    new Intl.DateTimeFormat("vi-VN", { timeZone: value }).format();
    return true;
  } catch {
    return false;
  }
}

export const birthProfileSchema = z
  .object({
    schemaVersion: z.literal(1).default(1),
    displayName: z.string().trim().min(1, "Hãy nhập tên lá số.").max(100),
    relation: z.enum(["self", "family", "friend", "other"]),
    birthDate: z.string().refine(isCalendarDate, "Ngày sinh chưa hợp lệ."),
    calendarType: z.enum(["solar", "lunar"]),
    birthTime: z.string(),
    timeAccuracy: z.enum(["exact", "approximate", "unknown"]),
    gender: z.enum(["male", "female", "other"]),
    birthPlace: z.string().trim().min(1, "Hãy nhập nơi sinh.").max(160),
    timezone: z.string().trim().max(64).refine(isTimeZone, "Múi giờ chưa hợp lệ."),
  })
  .superRefine((data, context) => {
    if (data.timeAccuracy !== "unknown" && !timePattern.test(data.birthTime)) {
      context.addIssue({ code: "custom", path: ["birthTime"], message: "Giờ sinh chưa hợp lệ." });
    }
  })
  .transform((data) => ({
    ...data,
    birthTime: data.timeAccuracy === "unknown" ? "" : data.birthTime,
  }));

export const birthProfileIdSchema = z.string().uuid("ID lá số chưa hợp lệ.");

export type BirthProfileInput = z.input<typeof birthProfileSchema>;
export type NormalizedBirthProfileInput = z.output<typeof birthProfileSchema>;

export type BirthProfileRecord = NormalizedBirthProfileInput & {
  id: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
};

export type BirthProfileActionState = {
  status: "idle" | "error" | "success";
  message?: string;
  profileId?: string;
  fieldErrors?: Record<string, string[]>;
};
