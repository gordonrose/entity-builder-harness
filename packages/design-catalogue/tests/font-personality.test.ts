import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, cpSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { artDirection, fontAssets, fontPersonality } from "../index.js";
import { validateFontPersonality, personalityEndpoints } from "../01.tokens/schema/font-personality.schema.js";
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import { verifyPersonalityEvidence } from "../02.resolvers/verifyPersonalityEvidence.js";
import { buildTokens, generatedArtifacts } from "../02.resolvers/buildTokens.js";
const root = fileURLToPath(new URL("../", import.meta.url));
const source = (): any => JSON.parse(readFileSync(resolve(root, "01.tokens/01.foundation/font-personality.json"), "utf8"));
const basis = (raw: any) => createHash("sha256").update(JSON.stringify({brief:artDirection, context:raw.context, specimen:raw.specimen})).digest("hex");
const first = (raw: any): any => raw.fonts.find((font: any) => font.assessment !== null).assessment;
function validate(raw: any) { return validateFontPersonality(raw, fontAssets, basis(raw)); }
function rejects(raw: any, code?: string) {
  assert.throws(() => validate(raw), error => error instanceof DesignConfigurationError &&
    (!code || error.code === code) && !error.message.includes("SENSITIVE_CANARY"));
}
test("all 240 registered families have complete evidence-bound reviewed assessments", () => {
  const parsed = validate(source());
  assert.deepEqual(parsed, fontPersonality);
  assert.equal(parsed.fonts.length, 240);
  assert.equal(parsed.fonts.filter(font => font.assessment?.state === "reviewed").length, 240);
  assert.equal(parsed.fonts.filter(font => font.assessment === null).length, 0);
  assert.equal(personalityEndpoints.length, 18);
  verifyPersonalityEvidence(parsed, resolve(root, "../.."));
  for (const {assessment:a} of parsed.fonts) if (a) {
    assert.equal(a.humanApproval, null);
    assert.equal(Object.keys(a.matches).length, 18);
    assert.ok(Object.values(a.matches).every(match => match.score !== null));
    assert.equal(Object.keys(a.roles).length, 4);
    assert.equal(a.evidence.captures.length, 2);
  }
});
test("zero, unknown and independent opposite matches remain distinct", () => {
  const raw = source(), a = first(raw);
  a.state = "draft"; a.review = null;
  a.matches.serious = {score:0,confidence:"medium",reason:"No useful serious contribution observed.",caveat:"Not an eligibility decision."};
  a.matches.playful = {score:25,confidence:"medium",reason:"Only a modest playful contribution observed.",caveat:"Does not complement the serious score."};
  a.matches.rational = {score:null,confidence:"not-assessed",reason:"Insufficient evidence.",caveat:"Not zero."};
  const parsed = validate(raw).fonts.find(font => font.assessment)?.assessment!;
  assert.equal(parsed.matches.serious!.score, 0);
  assert.equal(parsed.matches.playful!.score, 25);
  assert.equal(parsed.matches.rational!.score, null);
});
test("reviewed records require every endpoint; incomplete drafts remain explicit", () => {
  for (const endpoint of personalityEndpoints) {
    const raw = source(), a = first(raw);
    a.matches[endpoint] = {score:null, confidence:"not-assessed", reason:"Missing specimen evidence.", caveat:"Not zero match."};
    rejects(raw, "personality.evidence");
    a.state = "draft"; a.review = null;
    assert.equal(validate(raw).fonts.find(font => font.assessment)?.assessment!.matches[endpoint]!.score, null);
  }
});
test("targeted reassessment retains twelve explicit decisions and display-versus-task limits", () => {
  const parsed = validate(source());
  const expected = [
    ["bodoni-moda", "playful", 0, "high"],
    ["caveat", "playful", 25, "high"],
    ["kablammo", "futuristic", 0, "high"],
    ["kablammo", "playful", 100, "high"],
    ["oi", "playful", 100, "high"],
    ["uncial-antiqua", "playful", 25, "high"],
    ["zen-dots", "futuristic", 100, "high"],
    ["quantico", "historical", 50, "medium"],
    ["quantico", "futuristic", 75, "high"],
    ["megrim", "historical", 25, "medium"],
    ["megrim", "futuristic", 75, "high"],
    ["megrim", "playful", 50, "medium"],
  ] as const;
  for (const [id, endpoint, score, confidence] of expected) {
    const assessment = parsed.fonts.find(font => font.id === id)!.assessment!;
    assert.equal(assessment.matches[endpoint].score, score, id + "/" + endpoint);
    assert.equal(assessment.matches[endpoint].confidence, confidence, id + "/" + endpoint);
    assert.match(assessment.evidence.observations.join(" "), /alternative neutral copy/);
    assert.equal(assessment.review!.date, "2026-11-06");
    assert.equal(assessment.humanApproval, null);
  }
  const counts = {high: 0, medium: 0, low: 0, "not-assessed": 0};
  for (const font of parsed.fonts) if (font.assessment)
    for (const match of Object.values(font.assessment.matches)) counts[match.confidence]++;
  assert.equal(counts.high + counts.medium + counts.low, 4320);
  assert.equal(counts["not-assessed"], 0);
  const prior = JSON.parse(readFileSync(resolve(root, "../../docs/03.product/design/font-personality/history/pre-backfill-2026-11-06.json"), "utf8"));
  for (const font of prior.fonts) if (font.assessment) {
    const current = parsed.fonts.find(entry => entry.id === font.id)!.assessment!;
    for (const [endpoint,match] of Object.entries(font.assessment.matches))
      assert.deepEqual(current.matches[endpoint as keyof typeof current.matches], match, font.id + "/" + endpoint + " prior judgment retained");
    const {brand:_retired,...roles}=font.assessment.roles;
    assert.deepEqual(current.roles, roles, font.id + " surviving prior role decisions retained");
  }
  const megrim = parsed.fonts.find(font => font.id === "megrim")!.assessment!;
  assert.match(megrim.matches.historical.reason, /Limelight/);
  assert.match(megrim.matches.futuristic.reason, /both copy sets/);
  for (const id of ["megrim", "oi", "kablammo"]) {
    const assessment = parsed.fonts.find(font => font.id === id)!.assessment!;
    assert.equal(assessment.roles.reading.status, "unsuitable");
    assert.equal(assessment.roles.interface.status, "unsuitable");
  }
  assert.equal(parsed.fonts.find(font => font.id === "limelight")!.assessment!.matches.historical.score, 100);
  assert.equal(parsed.fonts.find(font => font.id === "inter")!.assessment!.matches.minimalist.score, 100);
});
test("the nine-axis migration retains all 240 prior decisions, face/capture identities and finite capacity", () => {
  const raw = source();
  const prior = JSON.parse(readFileSync(resolve(root,"../../docs/03.product/design/font-personality/history/pre-nine-axis-2026-11-06.json"),"utf8"));
  assert.equal(createHash("sha256").update(JSON.stringify(prior.fonts.slice(0,120))).digest("hex"),
    "56edd771294f65e53d57e05afc36350cdd8188e15a4be3e1908db65b0bb8c167");
  for (const font of prior.fonts) {
    const current=raw.fonts.find((f:any)=>f.id===font.id).assessment, old=font.assessment;
    for (const [endpoint,match] of Object.entries(old.matches)) assert.deepEqual(current.matches[endpoint],match,font.id+"/"+endpoint);
    const {brand:_retired,...roles}=old.roles;
    assert.deepEqual(current.roles,roles,font.id+"/roles");
    assert.deepEqual(current.evaluatedRoles,old.evaluatedRoles.filter((role:string)=>role!=="brand"),font.id+"/evaluatedRoles");
    for (const key of ["instance","humanApproval"]) assert.deepEqual(current[key],old[key],font.id+"/"+key);
    assert.deepEqual(current.evidence.captures,old.evidence.captures);
    assert.equal(current.evidence.source,old.evidence.source);
    assert.notEqual(current.basisSha256,old.basisSha256);
    assert.match(current.evidence.observations.at(-1),/Nine-axis applicability review/);
  }
  const assets: Parameters<typeof validateFontPersonality>[1][number][] = [...fontAssets];
  while (assets.length < 256) {
    const id = "capacity-extra-" + assets.length;
    assets.push({...fontAssets[0]!,id}); raw.fonts.push({id,assessment:null});
  }
  assert.equal(validateFontPersonality(raw,assets,basis(raw)).fonts.length,256);
  assets.push({...fontAssets[0]!,id:"capacity-overflow"});
  raw.fonts.push({id:"capacity-overflow",assessment:null});
  assert.throws(()=>validateFontPersonality(raw,assets,basis(raw)),e=>e instanceof DesignConfigurationError&&e.code==="personality.coverage");
});
test("old twelve-endpoint envelopes cannot claim reviewed eighteen-endpoint coverage", () => {
  const raw=source();raw.schema="kanbien.font-personality/v1";raw.briefRevision=2;rejects(raw,"personality.shape");
  for (const endpoint of ["fantasy","sci-fi","horror","romantic","rural","urban"]) {
    const missing=source();delete first(missing).matches[endpoint];rejects(missing);
  }
  const independent=source(), a=first(independent);a.state="draft";a.review=null;
  a.matches.fantasy.score=75;a.matches["sci-fi"].score=75;
  a.matches.horror.score=0;a.matches.romantic.score=0;
  assert.equal(validate(independent).fonts[0]!.assessment!.matches["sci-fi"].score,75);
});
test("future unassessed families stay distinct from completed zero-fit judgments", () => {
  const raw = source();
  raw.fonts[0].assessment = null;
  assert.equal(validate(raw).fonts[0]!.assessment, null);
});
test("official description and metadata references remain confined to the assessed family", () => {
  const raw = source();
  first(raw).evidence.source = "https://raw.githubusercontent.com/google/fonts/main/ofl/lora/METADATA.pb";
  assert.equal(validate(raw).fonts[0]!.assessment!.evidence.source, first(raw).evidence.source);
  for (const suffix of ["inter/METADATA.pb", "lora/other.json", "lora/METADATA.pb?untrusted=1", "lora/../inter/METADATA.pb"]) {
    first(raw).evidence.source = "https://raw.githubusercontent.com/google/fonts/main/ofl/" + suffix;
    rejects(raw, "personality.reference");
  }
});
test("closed structure, exact endpoints and anchored numeric percentages reject malformed payloads safely", () => {
  const mutations: ((raw:any)=>void)[] = [
    r => {r.schema="SENSITIVE_CANARY"}, r => {r.rubricRevision=2}, r => {r.briefRevision=1},
    r => {r.fonts.pop()}, r => {r.fonts[1]=r.fonts[0]},
    r => {r.fonts[0].id="SENSITIVE_CANARY"},
    r => {delete first(r).matches.playful},
    r => {first(r).matches.extra={score:100}},
    r => {first(r).matches.playful.score=83},
    r => {first(r).matches.playful.score="75"},
    r => {first(r).matches.playful.score=-25},
    r => {first(r).matches.playful.score=125},
    r => {first(r).matches.playful.score=null;first(r).matches.playful.confidence="high"},
    r => {first(r).matches.playful.reason="<SENSITIVE_CANARY>"},
    r => {first(r).matches.playful.reason="SENSITIVE_CANARY\u0000"},
    r => {first(r).roles.reading.status="SENSITIVE_CANARY"},
    r => {first(r).evaluatedRoles=["banner"];first(r).roles.heading.status="supported"},
    r => {first(r).humanApproval={approved:true}},
    r => {first(r).evidence.source="https://untrusted.example/SENSITIVE_CANARY"},
    r => {first(r).evidence.report="../../SENSITIVE_CANARY"},
    r => {first(r).evidence.sourceReviewedOn="2026-02-31"},
    r => {first(r).review=null},
    r => {first(r).evidence.captures=[]},
    r => {first(r).evidence.captures[0].path="../../SENSITIVE_CANARY"},
    r => {first(r).evidence.captures[1]=first(r).evidence.captures[0]},
  ];
  for (const mutate of mutations) { const raw=source(); mutate(raw); rejects(raw); }
});
test("face, version and brief/context/specimen identity cannot become implicitly stale", () => {
  for (const change of [
    (a:any) => {a.instance.sha256="0".repeat(64)},
    (a:any) => {a.instance.version="0.0.0"},
    (a:any) => {a.basisSha256="0".repeat(64)},
  ]) { const raw=source();change(first(raw));rejects(raw,"personality.stale"); }
  const changed = source(); changed.context.category="Different audience and category"; rejects(changed,"personality.stale");
  const unsupported = source(); first(unsupported).instance.weight=999; rejects(unsupported,"personality.capability");
  const stale = source(); first(stale).instance.version="0.0.0"; first(stale).state="stale";
  assert.equal(validate(stale).fonts.find(font=>font.assessment)?.assessment!.state,"stale");
});
test("missing or changed capture/report evidence cannot masquerade as reviewed", () => {
  const raw=source(); first(raw).evidence.captures[0].sha256="0".repeat(64);
  const parsed=validate(raw);
  assert.throws(()=>verifyPersonalityEvidence(parsed,resolve(root,"../..")),error=>error instanceof DesignConfigurationError&&error.code==="personality.evidence");
  assert.throws(()=>verifyPersonalityEvidence(validate(source()),tmpdir()),DesignConfigurationError);
});
test("invalid source fails before any of the fifteen generated outputs can be written", () => {
  const temp=mkdtempSync(resolve(tmpdir(),"personality-before-write-"));
  try {
    cpSync(resolve(root,"01.tokens"),resolve(temp,"01.tokens"),{recursive:true});
    const files=Object.keys(generatedArtifacts());
    assert.equal(files.length,15);
    const before=files.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8"));
    const raw=source();first(raw).matches.playful.score=83;
    writeFileSync(resolve(temp,"01.tokens/01.foundation/font-personality.json"),JSON.stringify(raw));
    assert.throws(()=>buildTokens("write",temp,root),DesignConfigurationError);
    assert.deepEqual(files.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8")),before);
  } finally { rmSync(temp,{recursive:true,force:true}); }
});
function typeContract() {
  // @ts-expect-error Public review metadata is deeply readonly.
  fontPersonality.fonts.push({id:"made-up",assessment:null});
  // @ts-expect-error No unsupported free-form score can enter the public type.
  const score: NonNullable<typeof fontPersonality.fonts[number]["assessment"]>["matches"]["playful"]["score"] = 83;
  void score;
}
void typeContract;
