import assert from "node:assert/strict";
import test from "node:test";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { artDirection, brandAxes, brandProfiles, type ArtDirectionReference } from "../index.js";
import { artDirectionAxes, validateArtDirection } from "../01.tokens/schema/art-direction.schema.js";
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import { generatedArtifacts, buildTokens } from "../02.resolvers/buildTokens.js";

const root = fileURLToPath(new URL("../", import.meta.url));
function input() {
  return {
    axes: JSON.parse(readFileSync(resolve(root, "01.tokens/05.brand-profiles/art-direction/axes.json"), "utf8")),
    references: JSON.parse(readFileSync(resolve(root, "01.tokens/05.brand-profiles/art-direction/references.json"), "utf8")),
  };
}
function rejects(run: () => unknown, code?: string) {
  assert.throws(run, error => error instanceof DesignConfigurationError &&
    (!code || error.code === code) && !error.message.includes("SENSITIVE_CANARY"));
}
test("shared art direction has forty-five explicit positions and exactly nineteen neutral/single-extreme proposals", () => {
  const { axes, references } = input();
  const result = validateArtDirection(axes, references, brandProfiles);
  assert.deepEqual(result, artDirection);
  assert.equal(result.status, "proposed");
  assert.equal(result.context.basis, "assumed");
  assert.deepEqual(result.context.usage, ["product-interface", "marketing"]);
  assert.deepEqual(result.axes.map(axis => axis.id), Object.keys(artDirectionAxes));
  assert.equal(result.axes.flatMap(axis => axis.positions).length, 45);
  for (const axis of result.axes) assert.deepEqual(axis.positions.map(position => position.id), artDirectionAxes[axis.id]);
  const expected = ["neutral", ...Object.values(artDirectionAxes).flatMap(positions => [positions[0], positions[4]])].sort();
  assert.deepEqual(result.references.map(ref => ref.id).sort(), expected);
  assert.deepEqual(result.rolePolicies.map(policy => policy.id), ["display", "reading", "interface"]);
  assert.equal(brandProfiles.length, 625);
  assert.equal(Object.keys(brandAxes).length, 4);
  for (const ref of result.references) {
    assert.equal(ref.status, "proposed");
    assert.deepEqual(Object.keys(ref.typography), ["display", "reading", "interface"]);
    if (ref.sample.kind === "legacy-four-axis") {
      const profileId = ref.sample.profile;
      const profile = brandProfiles.find(profile => profile.id === profileId)!;
      assert.deepEqual(profile.spectra, {
        character: ref.spectra.convention === "conventional" ? "traditional" : ref.spectra.convention,
        motivation: ref.spectra.motivation, expression: ref.spectra.expression,
        relationship: ref.spectra.relationship === "approachable" ? "accessible" : ref.spectra.relationship,
      });
      assert.equal(ref.spectra.era, "neutral"); assert.equal(ref.spectra.tone, "neutral");
    } else assert.ok([ref.spectra.era,ref.spectra.tone,ref.spectra.world,ref.spectra.atmosphere,ref.spectra.setting].some(value=>value!=="neutral"));
    assert.deepEqual(Object.keys(ref.domains), ["typography", "colour", "shape", "layout", "motion"]);
    assert.equal(Object.values(ref.spectra).filter(value => value !== "neutral").length, ref.id === "neutral" ? 0 : 1);
  }
});
test("axis source rejects absent, unknown, unsafe or unreviewed contract shapes without leaking data", () => {
  for (const mutate of [
    (raw: any) => { raw.schema = "SENSITIVE_CANARY"; },
    (raw: any) => { raw.revision = 1; },
    (raw: any) => { raw.status = "approved"; },
    (raw: any) => { raw.context.basis = "inferred"; },
    (raw: any) => { raw.context.usage = ["marketing", "marketing"]; },
    (raw: any) => { delete raw.context.language; },
    (raw: any) => { raw.context.audience = ""; },
    (raw: any) => { raw.context.category = "<SENSITIVE_CANARY>"; },
    (raw: any) => { raw.invariants = []; },
    (raw: any) => { raw.invariants = ["duplicate", "duplicate"]; },
    (raw: any) => { raw.invariants = Array(9).fill("too many"); },
    (raw: any) => { raw.sampleContent.brand = "x".repeat(1201); },
    (raw: any) => { raw.sampleContent.body = "SENSITIVE_CANARY\n"; },
    (raw: any) => { raw.schema = "kanbien.art-direction-axes/v1"; },
    (raw: any) => { delete raw.rolePolicies; },
    (raw: any) => { raw.rolePolicies.pop(); },
    (raw: any) => { raw.rolePolicies[1] = raw.rolePolicies[0]; },
    (raw: any) => { raw.rolePolicies[0].require = []; },
    (raw: any) => { raw.rolePolicies[2].forbid = ["<SENSITIVE_CANARY>"]; },
    (raw: any) => { raw.axes = []; },
    (raw: any) => { raw.axes[1] = raw.axes[0]; },
    (raw: any) => { raw.axes[0].positions.pop(); },
    (raw: any) => { raw.axes[0].positions[2].id = "SENSITIVE_CANARY"; },
    (raw: any) => { delete raw.axes[0].positions[2].intent; },
    (raw: any) => { raw.axes[0].notImplied = [null]; },
    (raw: any) => { raw.extra = "SENSITIVE_CANARY"; },
  ]) {
    const { axes, references } = input(); mutate(axes);
    rejects(() => validateArtDirection(axes, references, brandProfiles));
  }
  for (const raw of [undefined, null, [], "SENSITIVE_CANARY", Object.create({ inherited: true }),
    JSON.parse('{"__proto__":"SENSITIVE_CANARY"}')]) {
    rejects(() => validateArtDirection(raw, input().references, brandProfiles));
  }
});
test("nine-axis migration preserves all six prior definitions and rejects the old envelopes", () => {
  const prior=JSON.parse(readFileSync(resolve(root,"../../docs/03.product/design/font-personality/history/pre-nine-axis-brief-2026-11-06.json"),"utf8"));
  const current=input();
  assert.deepEqual(current.axes.axes.slice(0,6),prior.axes.axes);
  assert.deepEqual(current.references.references.slice(0,13).map((ref:any)=>{
    const {world,atmosphere,setting,...spectra}=ref.spectra;
    assert.deepEqual([world,atmosphere,setting],["neutral","neutral","neutral"]);
    return {...ref,spectra};
  }),prior.references.references);
  rejects(()=>validateArtDirection(prior.axes,prior.references,brandProfiles),"art-direction.shape");
  for (const axis of ["world","atmosphere","setting"]) {
    const raw=input(), ref=raw.references.references.find((r:any)=>r.spectra[axis]!=="neutral");
    ref.sample={kind:"legacy-four-axis",reason:"The added axis has no legacy comparison bridge."};
    rejects(()=>validateArtDirection(raw.axes,raw.references,brandProfiles),"art-direction.reference");
  }
});
test("reference coverage, mixed/leaning positions, statuses and sample coordinate mismatches fail closed", () => {
  for (const mutate of [
    (raw: any) => { raw.schema = "SENSITIVE_CANARY"; },
    (raw: any) => { raw.revision = 0; },
    (raw: any) => { raw.references.pop(); },
    (raw: any) => { raw.references[1] = raw.references[0]; },
    (raw: any) => { raw.references[0].id = "SENSITIVE_CANARY"; },
    (raw: any) => { raw.references[0].status = "approved"; },
    (raw: any) => { delete raw.references[0].spectra.convention; },
    (raw: any) => { raw.references[0].spectra.convention = "SENSITIVE_CANARY"; },
    (raw: any) => { raw.references[1].spectra.motivation = "emotional"; },
    (raw: any) => { raw.references[1].id = "leans-conventional"; raw.references[1].spectra.convention = "leans-conventional"; },
    (raw: any) => { raw.references[0].sample.kind = "approved-target"; },
    (raw: any) => { raw.references[0].sample.profile = "SENSITIVE_CANARY"; },
    (raw: any) => { raw.references[1].sample.profile = "voice-2222"; },
    (raw: any) => { delete raw.references[0].domains.colour; },
    (raw: any) => { raw.references[0].domains.radius = "SENSITIVE_CANARY"; },
    (raw: any) => { raw.references[0].typography.interface.mustShow = []; },
    (raw: any) => { delete raw.references[0].typography.reading; },
    (raw: any) => { raw.references[0].typography.extra = "SENSITIVE_CANARY"; },
    (raw: any) => { raw.references[0].typography.display.mayUse = ["SENSITIVE_CANARY\n"]; },
    (raw: any) => { raw.references[9].sample = {kind: "legacy-four-axis", profile: "voice-2222"}; },
    (raw: any) => { raw.references[0].sample = {kind: "uncalibrated", reason: "Cannot silently discard a legacy comparison"}; },
    (raw: any) => { raw.references[0].reviewQuestion = "<SENSITIVE_CANARY>"; },
  ]) {
    const { axes, references } = input(); mutate(references);
    rejects(() => validateArtDirection(axes, references, brandProfiles));
  }
  rejects(() => validateArtDirection(input().axes, null, brandProfiles));
});
test("review generation is deterministic, bounded and does not rewrite existing typography artifacts", () => {
  const artifacts = generatedArtifacts();
  assert.deepEqual(artifacts, generatedArtifacts());
  assert.ok(Buffer.byteLength(artifacts["art-direction.ts"]!) < 100_000);
  assert.match(artifacts["art-direction.ts"]!, /Creative proposals; not approved recommendations/);
  assert.deepEqual(Object.keys(artifacts).sort(), [
    "font-personality.ts", "typography-calibration-ids.ts", "typography-calibrations.ts", "typography-calibrations.css", "art-direction.ts", "brand-profiles.ts", "design-ids.ts", "font-assets.ts", "font-faces.css",
    "font-licenses.txt", "font-profiles.ts", "token-docs.json", "token-names.ts", "tokens.css", "typography-roles.ts",
  ].sort());
  for (const [name, text] of Object.entries(artifacts))
    assert.equal(text, readFileSync(resolve(root, "01.tokens/generated", name), "utf8"), name);
});
test("invalid, missing and malformed art-direction sources fail before any generated output writes", () => {
  const temp = mkdtempSync(resolve(tmpdir(), "art-direction-validation-"));
  try {
    cpSync(resolve(root, "01.tokens"), resolve(temp, "01.tokens"), { recursive: true });
    const outputs = Object.keys(generatedArtifacts(temp));
    const before = outputs.map(name => readFileSync(resolve(temp, "01.tokens/generated", name), "utf8"));
    const file = resolve(temp, "01.tokens/05.brand-profiles/art-direction/references.json");
    const raw = input().references;
    raw.references[0].sample.profile = "SENSITIVE_CANARY";
    writeFileSync(file, JSON.stringify(raw));
    rejects(() => buildTokens("write", temp), "art-direction.reference");
    assert.deepEqual(outputs.map(name => readFileSync(resolve(temp, "01.tokens/generated", name), "utf8")), before);
    writeFileSync(file, "{SENSITIVE_CANARY");
    rejects(() => buildTokens("write", temp), "source.parse-failed");
    rmSync(file);
    rejects(() => buildTokens("write", temp), "source.read-failed");
    assert.deepEqual(outputs.map(name => readFileSync(resolve(temp, "01.tokens/generated", name), "utf8")), before);
  } finally { rmSync(temp, { recursive: true }); }
});
const validId: ArtDirectionReference["id"] = "historical";
void validId;
// @ts-expect-error Only the nineteen reference IDs are public choices.
const invalidId: ArtDirectionReference["id"] = "made-up";
void invalidId;
// @ts-expect-error Proposed creative metadata is not an approved result.
const approved: ArtDirectionReference["status"] = "approved";
void approved;
if (false) {
  // @ts-expect-error Public generated metadata is readonly.
  artDirection.revision = 4;
}
