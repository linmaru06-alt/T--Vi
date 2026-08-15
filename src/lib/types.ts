export type CalendarType = "solar" | "lunar";
export type Gender = "male" | "female" | "other";
export type BirthRelation = "self" | "family" | "friend" | "other";

export interface BirthInput {
  schemaVersion: 1;
  displayName: string;
  relation: BirthRelation;
  birthDate: string;
  calendarType: CalendarType;
  birthTime: string;
  timeAccuracy: "exact" | "approximate" | "unknown";
  gender: Gender;
  birthPlace: string;
  timezone: string;
}

export interface ChartStar {
  id: string;
  name: string;
  kind: "major" | "supporting";
  state?: "miếu" | "vượng" | "đắc" | "bình" | "hãm";
}

export interface ChartPalace {
  id: string;
  name: string;
  earthlyBranch: string;
  stars: ChartStar[];
}

export interface HoroscopeChart {
  schemaVersion: 1;
  engineVersion: string;
  inputSnapshot: BirthInput;
  palaces: ChartPalace[];
  provenance: string[];
  warnings: string[];
}

export interface HoroscopeEngine {
  calculate(input: BirthInput): HoroscopeChart;
}

export interface InterpretationRequest {
  chartId: string;
  palaceId?: string;
  question?: string;
}

export interface InterpretationResponse {
  summary: string;
  highlights: string[];
  evidence: Array<{ sourceId: string; excerpt: string }>;
  followUpQuestions: string[];
  disclaimer: string;
}

export interface InterpretationService {
  interpret(request: InterpretationRequest): Promise<InterpretationResponse>;
}
