// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.schema.font-personality-v1
//   version: 3
//   status: active
//   created_on: "2026-11-05"
//   updated_on: "2026-11-07"
//   layer: 03.product
//   domain: packages.design-catalogue
//   disciplines: [frontend, architecture]
//   kind: schema
//   purpose: Validate bounded endpoint scores, exact catalogue coverage and evidence-bound font assessment records.
//   portability: {class: source-only, targets: []}
//   used_by:
//   - id: product.design.guide.font-personality-v1
//     path: packages/design-catalogue/01.tokens/schema/font-personality.v1.guide.md


import { DesignConfigurationError, exactKeys, objectRecord } from "./tokens.schema.js";
import { personalityEndpoints } from "../../font-personality.types.js";
export { personalityEndpoints } from "../../font-personality.types.js";
export const personalityRoles = ["banner", "heading", "reading", "interface"] as const;
import type { FontPersonalitySource } from "../../font-personality.types.js";
import type { PersonalityAsset } from "../../font-personality.types.js";
export type { FontPersonalitySource, PersonalityAsset } from "../../font-personality.types.js";
type Code = "personality.shape" | "personality.coverage" | "personality.reference" | "personality.capability" | "personality.stale" | "personality.evidence";
function fail(code: Code = "personality.shape"): never {
  throw new DesignConfigurationError(code, "font-personality");
}
function record(raw: unknown, fields: readonly string[]): Record<string, unknown> {
  const value = objectRecord(raw, "font-personality");
  exactKeys(value, fields, "font-personality");
  if (fields.some(field => !Object.hasOwn(value, field))) fail();
  return value;
}
function prose(raw: unknown): raw is string {
  return typeof raw === "string" && raw.trim().length > 0 && raw.length <= 1200 && !/[<>\u0000-\u001f]/.test(raw);
}
function text(raw: unknown): void { if (!prose(raw)) fail(); }
function date(raw: unknown): void {
  if (typeof raw !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(raw) ||
    !Number.isFinite(Date.parse(raw)) || new Date(raw).toISOString().slice(0, 10) !== raw) fail();
}
function strings(raw: unknown, minimum = 1): raw is string[] {
  return Array.isArray(raw) && raw.length >= minimum && raw.length <= 12 &&
    raw.every(prose) && new Set(raw).size === raw.length;
}
export function validateFontPersonality(raw: unknown, assets: readonly PersonalityAsset[], expectedBasis: string): FontPersonalitySource {
  const root = record(raw, ["schema", "rubricRevision", "briefRevision", "context", "specimen", "fonts"]);
  if (root.schema !== "kanbien.font-personality/v3" || root.rubricRevision !== 1 || root.briefRevision !== 4) fail();
  const context = record(root.context, ["id", "audience", "category", "conventionBaseline", "comparisons"]);
  for (const field of ["id", "audience", "category", "conventionBaseline"]) text(context[field]);
  if (!strings(context.comparisons) || context.comparisons.some(id => !assets.some(font => font.id === id))) fail("personality.reference");
  const specimen = record(root.specimen, ["id", ...personalityRoles, "sizes"]);
  if (specimen.id !== "font-personality-v1") fail();
  for (const role of personalityRoles) text(specimen[role]);
  const sizes = record(specimen.sizes, personalityRoles);
  for (const role of personalityRoles) if (typeof sizes[role] !== "number" ||
    !Number.isInteger(sizes[role]) || sizes[role] < 12 || sizes[role] > 96) fail();
  if (!Array.isArray(root.fonts) || root.fonts.length !== assets.length || assets.length > 256) fail("personality.coverage");
  const seen = new Set<string>();
  for (const rawFont of root.fonts) {
    const font = record(rawFont, ["id", "assessment"]);
    if (typeof font.id !== "string" || seen.has(font.id)) fail("personality.coverage");
    seen.add(font.id);
    const asset = assets.find(asset => asset.id === font.id);
    if (!asset) fail("personality.reference");
    if (font.assessment === null) continue;
    const a = record(font.assessment, ["state", "basisSha256", "instance", "evaluatedRoles", "matches", "roles", "evidence", "review", "humanApproval"]);
    if (typeof a.state !== "string" || !["draft", "reviewed", "rejected", "stale"].includes(a.state) || a.humanApproval !== null) fail();
    if (typeof a.basisSha256 !== "string" || !/^[a-f0-9]{64}$/.test(a.basisSha256)) fail();
    if (a.state !== "stale" && a.basisSha256 !== expectedBasis) fail("personality.stale");
    const instance = record(a.instance, ["version", "weight", "style", "sha256"]);
    if (typeof instance.version !== "string" || !/^\d+\.\d+\.\d+$/.test(instance.version) ||
      typeof instance.sha256 !== "string" || !/^[a-f0-9]{64}$/.test(instance.sha256)) fail();
    if (typeof instance.weight !== "number" || !Number.isInteger(instance.weight) ||
      instance.weight < 1 || instance.weight > 1000 || (typeof instance.style !== "string" || !["normal", "italic"].includes(instance.style))) fail("personality.capability");
    const face = asset.faces.find(face => face.style === instance.style &&
      (instance.weight as number) >= face.minimumWeight && (instance.weight as number) <= face.maximumWeight);
    if (a.state !== "stale" && (!asset.weights.includes(instance.weight) ||
      !asset.styles.includes(instance.style as string) || !face)) fail("personality.capability");
    if (a.state !== "stale" && (instance.version !== asset.version || face?.sha256 !== instance.sha256)) fail("personality.stale");
    if (!strings(a.evaluatedRoles) || a.evaluatedRoles.some(role => !(personalityRoles as readonly string[]).includes(role))) fail();
    const matches = record(a.matches, personalityEndpoints);
    for (const endpoint of personalityEndpoints) {
      const m = record(matches[endpoint], ["score", "confidence", "reason", "caveat"]);
      if (m.score !== null && (typeof m.score !== "number" || ![0, 25, 50, 75, 100].includes(m.score))) fail();
      if (m.score === null ? m.confidence !== "not-assessed" : (typeof m.confidence !== "string" || !["low", "medium", "high"].includes(m.confidence))) fail();
      if (a.state === "reviewed" && m.score === null) fail("personality.evidence");
      text(m.reason); text(m.caveat);
    }
    const roles = record(a.roles, personalityRoles);
    for (const role of personalityRoles) {
      const r = record(roles[role], ["status", "reason"]);
      if (typeof r.status !== "string" || !["supported", "restricted", "unsuitable", "unknown"].includes(r.status)) fail();
      if (r.status !== "unknown" && !a.evaluatedRoles.includes(role)) fail("personality.reference");
      text(r.reason);
    }
    const e = record(a.evidence, ["source", "sourceReviewedOn", "observations", "captures", "report", "repeatNotes"]);
    const sourcePrefix = "https://raw.githubusercontent.com/google/fonts/main/ofl/" + font.id.replaceAll("-", "") + "/";
    if (e.source !== sourcePrefix + "DESCRIPTION.en_us.html" && e.source !== sourcePrefix + "METADATA.pb") fail("personality.reference");
    date(e.sourceReviewedOn); text(e.repeatNotes);
    if (!strings(e.observations, a.state === "reviewed" ? 1 : 0)) fail();
    if (e.report !== "docs/03.product/design/font-personality/" + font.id + ".md") fail("personality.reference");
    if (!Array.isArray(e.captures) || e.captures.length > 2 || (a.state === "reviewed" && e.captures.length !== 2)) fail("personality.evidence");
    const capturePaths = new Set<string>();
    for (const rawCapture of e.captures) {
      const capture = record(rawCapture, ["path", "sha256"]);
      const prefix = "docs/03.product/design/font-personality/evidence/" + font.id;
      if ((capture.path !== prefix + "-pass-1.png" && capture.path !== prefix + "-pass-2.png") ||
        typeof capture.path !== "string" || capturePaths.has(capture.path) ||
        typeof capture.sha256 !== "string" || !/^[a-f0-9]{64}$/.test(capture.sha256)) fail("personality.evidence");
      capturePaths.add(capture.path);
    }
    if (a.review !== null) {
      const review = record(a.review, ["by", "date", "kind", "decision", "notes"]);
      if (review.kind !== "agent" || (typeof review.decision !== "string" || !["retain", "revise"].includes(review.decision))) fail();
      text(review.by); text(review.notes); date(review.date);
    }
    if (a.state === "reviewed" && a.review === null) fail("personality.evidence");
  }
  return root as unknown as FontPersonalitySource;
}
export const fontPersonalityFieldGuide = {
  schema: "Exact v3 collection; rubric 1 and nine-axis brief 4. Retired identity role rejects; all bundled IDs occur once; device fallbacks are excluded.",
  context: "Explicit assumed audience/category, named category convention and registered comparison IDs.",
  specimen: "Shared four-role copy and integer 12..96px reference sizes; retained specimen ID identifies surviving inspected copy, not a new capture pass.",
  fonts: "One record per bundled family: assessment null means unassessed, not zero match.",
  instance: "Exact pinned version, actual weight/style and WOFF2 SHA-256. Implicit stale references reject; explicitly stale records remain labelled unusable.",
  matches: "Exactly eighteen endpoints; anchored numeric 0/25/50/75/100 or null, independent opposite ends, separate confidence/reason/caveat. Reviewed entries require all eighteen numeric judgments.",
  roles: "Exactly banner/heading/reading/interface decisions with reasons. A non-unknown decision requires that role to have been inspected.",
  evidence: "Reviewed entries require two distinct confined capture paths/hashes, source date, observations and named agent review. Source is the assessed family's official Google Fonts description or METADATA.pb when its description is unavailable; generation verifies local evidence bytes.",
  state: "Draft/reviewed/rejected/stale. Reviewed means agent review, never automatic human approval. No ranker consumes these records.",
} as const;
