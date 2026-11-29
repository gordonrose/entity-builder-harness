// Public data contracts; no validators, file reads or runtime font selection.
export type PersonalityRole = "banner" | "heading" | "reading" | "interface";
export interface PersonalityAsset {
  id: string; version: string; weights: readonly number[]; styles: readonly string[];
  faces: readonly { style: string; minimumWeight: number; maximumWeight: number; sha256: string }[];
}
export const personalityEndpoints = ["conventional", "disruptive", "rational", "emotional", "minimalist", "maximalist", "authoritative", "approachable", "historical", "futuristic", "serious", "playful", "fantasy", "sci-fi", "horror", "romantic", "rural", "urban"] as const;
export type PersonalityEndpoint = typeof personalityEndpoints[number];
export interface PersonalityMatch {
  score: 0 | 25 | 50 | 75 | 100 | null;
  confidence: "low" | "medium" | "high" | "not-assessed";
  reason: string; caveat: string;
}
export interface PersonalityAssessment {
  state: "draft" | "reviewed" | "rejected" | "stale";
  basisSha256: string;
  instance: { version: string; weight: number; style: "normal" | "italic"; sha256: string };
  evaluatedRoles: PersonalityRole[];
  matches: Record<PersonalityEndpoint, PersonalityMatch>;
  roles: Record<PersonalityRole, { status: "supported" | "restricted" | "unsuitable" | "unknown"; reason: string }>;
  evidence: {
    source: string; sourceReviewedOn: string; observations: string[];
    captures: { path: string; sha256: string }[]; report: string; repeatNotes: string;
  };
  review: { by: string; date: string; kind: "agent"; decision: "retain" | "revise"; notes: string } | null;
  humanApproval: null;
}
export interface FontPersonalitySource {
  schema: "kanbien.font-personality/v3"; rubricRevision: 1; briefRevision: 4;
  context: { id: string; audience: string; category: string; conventionBaseline: string; comparisons: string[] };
  specimen: { id: string; banner: string; heading: string; reading: string; interface: string; sizes: Record<PersonalityRole, number> };
  fonts: { id: string; assessment: PersonalityAssessment | null }[];
}
type DeepReadonly<T> = T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T;
export type FontPersonality = DeepReadonly<FontPersonalitySource>;
export type FontPersonalityEntry = FontPersonality["fonts"][number];
