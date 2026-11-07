import { DesignConfigurationError, exactKeys, objectRecord } from "./tokens.schema.js";

// Nine-axis review vocabulary is deliberately separate from the legacy four-axis font engine.
export const artDirectionAxes = {
  convention: ["conventional", "leans-conventional", "neutral", "leans-disruptive", "disruptive"],
  motivation: ["rational", "leans-rational", "neutral", "leans-emotional", "emotional"],
  expression: ["minimalist", "leans-minimalist", "neutral", "leans-maximalist", "maximalist"],
  relationship: ["authoritative", "leans-authoritative", "neutral", "leans-approachable", "approachable"],
  era: ["historical", "leans-historical", "neutral", "leans-futuristic", "futuristic"],
  tone: ["serious", "leans-serious", "neutral", "leans-playful", "playful"],
  world: ["fantasy", "leans-fantasy", "neutral", "leans-sci-fi", "sci-fi"],
  atmosphere: ["horror", "leans-horror", "neutral", "leans-romantic", "romantic"],
  setting: ["rural", "leans-rural", "neutral", "leans-urban", "urban"],
} as const;
type AxisId = keyof typeof artDirectionAxes;
type Spectra = Record<AxisId, string>;
type Channel = "display" | "reading" | "interface";
export interface ArtDirectionPosition { id: string; intent: string; encourage: string[]; avoid: string[] }
export interface ArtDirectionAxis { id: AxisId; label: string; question: string; notImplied: string[]; positions: ArtDirectionPosition[] }
export interface RolePolicy {
  id: Channel; label: string; purpose: string; examples: string[];
  allow: string[]; require: string[]; forbid: string[];
}
export interface ArtDirectionReference {
  id: string; label: string; status: "proposed"; spectra: Spectra; intent: string;
  encourage: string[]; avoid: string[];
  typography: Record<Channel, { mustShow: string[]; mayUse: string[]; mustNot: string[] }>;
  domains: { typography: string; colour: string; shape: string; layout: string; motion: string };
  reviewQuestion: string;
  sample: { kind: "legacy-four-axis"; profile: string } | { kind: "uncalibrated"; reason: string };
}
export interface ArtDirection {
  schema: "kanbien.art-direction/v4"; revision: 4; status: "proposed";
  context: { basis: "assumed"; audience: string; category: string; usage: ["product-interface", "marketing"]; language: string };
  invariants: string[]; rolePolicies: RolePolicy[];
  sampleContent: { banner: string; heading: string; body: string; interfaceLabel: string; interfaceHelp: string };
  axes: ArtDirectionAxis[]; references: ArtDirectionReference[];
}
function fail(code: "art-direction.shape" | "art-direction.coverage" | "art-direction.reference"): never {
  throw new DesignConfigurationError(code, "art-direction");
}
function text(raw: unknown): string {
  if (typeof raw !== "string" || raw.trim().length === 0 || raw.length > 1200 || /[<>\u0000-\u001f]/.test(raw)) return fail("art-direction.shape");
  return raw;
}
function texts(raw: unknown): string[] {
  if (!Array.isArray(raw) || raw.length < 1 || raw.length > 8) return fail("art-direction.shape");
  const values = raw.map(text);
  if (new Set(values).size !== values.length) return fail("art-direction.shape");
  return values;
}
function record(raw: unknown, fields: readonly string[]) {
  const value = objectRecord(raw, "art-direction");
  exactKeys(value, fields, "art-direction");
  if (fields.some(field => !Object.hasOwn(value, field))) return fail("art-direction.shape");
  return value;
}
const axisIds = Object.keys(artDirectionAxes) as AxisId[];
const channels = ["display", "reading", "interface"] as const;

/** Validates proposed briefs, not font suitability. Legacy samples cannot resolve the new axes. */
export function validateArtDirection(axesRaw: unknown, referencesRaw: unknown,
  profiles: readonly { id: string; spectra: Record<string, string> }[]): ArtDirection {
  const root = record(axesRaw, ["schema", "revision", "status", "context", "invariants", "sampleContent", "axes", "rolePolicies"]);
  const refs = record(referencesRaw, ["schema", "revision", "references"]);
  if (root.schema !== "kanbien.art-direction-axes/v4" || refs.schema !== "kanbien.art-direction-references/v4" ||
    root.revision !== 4 || refs.revision !== root.revision || root.status !== "proposed") return fail("art-direction.shape");
  const context = record(root.context, ["basis", "audience", "category", "usage", "language"]);
  if (context.basis !== "assumed" || !Array.isArray(context.usage) ||
    context.usage.length !== 2 || context.usage[0] !== "product-interface" || context.usage[1] !== "marketing") return fail("art-direction.shape");
  text(context.audience); text(context.category); text(context.language);
  texts(root.invariants);
  const content = record(root.sampleContent, ["banner", "heading", "body", "interfaceLabel", "interfaceHelp"]);
  Object.values(content).forEach(text);
  if (!Array.isArray(root.rolePolicies) || root.rolePolicies.length !== channels.length) return fail("art-direction.coverage");
  for (const [index, raw] of root.rolePolicies.entries()) {
    const policy = record(raw, ["id", "label", "purpose", "examples", "allow", "require", "forbid"]);
    if (policy.id !== channels[index]) return fail("art-direction.coverage");
    text(policy.label); text(policy.purpose);
    for (const field of ["examples", "allow", "require", "forbid"]) texts(policy[field]);
  }
  if (!Array.isArray(root.axes) || root.axes.length !== axisIds.length) return fail("art-direction.coverage");
  for (const [index, raw] of root.axes.entries()) {
    const axis = record(raw, ["id", "label", "question", "notImplied", "positions"]);
    const id = axisIds[index]!;
    if (axis.id !== id) return fail("art-direction.coverage");
    text(axis.label); text(axis.question); texts(axis.notImplied);
    if (!Array.isArray(axis.positions) || axis.positions.length !== 5) return fail("art-direction.coverage");
    for (const [positionIndex, positionRaw] of axis.positions.entries()) {
      const position = record(positionRaw, ["id", "intent", "encourage", "avoid"]);
      if (position.id !== artDirectionAxes[id][positionIndex]) return fail("art-direction.coverage");
      text(position.intent); texts(position.encourage); texts(position.avoid);
    }
  }
  if (!Array.isArray(refs.references) || refs.references.length !== 19) return fail("art-direction.coverage");
  const seen = new Set<string>();
  for (const raw of refs.references) {
    const ref = record(raw, ["id", "label", "status", "spectra", "intent", "encourage", "avoid", "typography", "domains", "reviewQuestion", "sample"]);
    const spectra = record(ref.spectra, axisIds);
    const changed = axisIds.filter(axis => spectra[axis] !== "neutral");
    if (changed.length > 1 || axisIds.some(axis => !artDirectionAxes[axis].some(position => position === spectra[axis])))
      return fail("art-direction.coverage");
    const axis = changed[0];
    const position = axis ? spectra[axis] : "neutral";
    if (axis && position !== artDirectionAxes[axis][0] && position !== artDirectionAxes[axis][4]) return fail("art-direction.coverage");
    if (ref.id !== position || seen.has(text(ref.id))) return fail("art-direction.coverage");
    seen.add(ref.id as string);
    if (ref.status !== "proposed") return fail("art-direction.shape");
    text(ref.label); text(ref.intent); text(ref.reviewQuestion); texts(ref.encourage); texts(ref.avoid);
    const typography = record(ref.typography, channels);
    for (const channel of channels) {
      const treatment = record(typography[channel], ["mustShow", "mayUse", "mustNot"]);
      Object.values(treatment).forEach(texts);
    }
    Object.values(record(ref.domains, ["typography", "colour", "shape", "layout", "motion"])).forEach(text);
    const sampleRaw = objectRecord(ref.sample, "art-direction");
    if (axis === "era" || axis === "tone" || axis === "world" || axis === "atmosphere" || axis === "setting") {
      const sample = record(sampleRaw, ["kind", "reason"]);
      if (sample.kind !== "uncalibrated") return fail("art-direction.reference");
      text(sample.reason);
    } else {
      const sample = record(sampleRaw, ["kind", "profile"]);
      if (sample.kind !== "legacy-four-axis" || typeof sample.profile !== "string") return fail("art-direction.reference");
      const profile = profiles.find(profile => profile.id === sample.profile);
      // Explicit comparison bridge only. No nine-axis recommendation is inferred.
      const projected = {
        character: spectra.convention === "conventional" ? "traditional" : spectra.convention,
        motivation: spectra.motivation, expression: spectra.expression,
        relationship: spectra.relationship === "approachable" ? "accessible" : spectra.relationship,
      };
      if (!profile || Object.entries(projected).some(([id, value]) => profile.spectra[id] !== value))
        return fail("art-direction.reference");
    }
  }
  return {
    schema: "kanbien.art-direction/v4", revision: 4, status: "proposed",
    context: context as unknown as ArtDirection["context"], invariants: root.invariants as string[],
    rolePolicies: root.rolePolicies as unknown as RolePolicy[],
    sampleContent: content as unknown as ArtDirection["sampleContent"],
    axes: root.axes as unknown as ArtDirectionAxis[], references: refs.references as unknown as ArtDirectionReference[],
  };
}
export const artDirectionFieldGuide = {
  schema: "Exact v4 source envelopes produce kanbien.art-direction/v4. Identity sample retired; older shapes reject.",
  revision: "Exact scope revision 4 across both sources; unchanged nine-axis definitions, proposed state does not imply acceptance.",
  context: "Required assumed audience/category/language and ordered interface/marketing usages. No audience or culture inference.",
  invariants: "1..8 distinct bounded requirements separate function from personality.",
  sampleContent: "Identical banner/heading/body and interface label/helper copy for comparisons. Identity assets are product-owned.",
  rolePolicies: "Exactly display, reading and interface in order, each with purpose/examples and allow/require/forbid arrays. These are review constraints, not implemented font-eligibility rules.",
  axes: "Nine ordered axes and forty-five exact positions. Conventional/disruptive is category conformity; era and tone are independent.",
  "axes[].positions": "Exact ID, observable intent, encouraged treatments and rejected shortcuts. Neutral is explicit.",
  references: "Nineteen unique anchors: neutral and each single-axis extreme. No mixed/leaning substitute.",
  "references[].spectra": "All nine known axes required. The reference ID equals its unique extreme or neutral.",
  "references[].typography": "Display/reading/interface each require mustShow, mayUse and mustNot arrays; no generic shared placement paragraph.",
  "references[].domains": "Conceptual typography/colour/shape/layout/motion guidance; no future subset values are installed.",
  "references[].sample": "Nine legacy-four-axis comparisons with validated explicit name/coordinate bridge; era/tone/world/atmosphere/setting extremes require uncalibrated and a reason. They cannot silently display a neutral font as a resolved new axis.",
  "references[].reviewQuestion": "Required human distinction question. No automated perceptual score or approval persistence.",
} as const;
