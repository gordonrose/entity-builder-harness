import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, mkdtempSync, cpSync, writeFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { resolveDesign, type DesignSources } from "../02.resolvers/resolveDesign.js";
import { validateRegistry, DesignConfigurationError } from "../02.resolvers/validateTokens.js";
import { buildTokens, generatedArtifacts, readSource } from "../02.resolvers/buildTokens.js";

const packageRoot = fileURLToPath(new URL("../", import.meta.url));
const json = (path: string): unknown => JSON.parse(readFileSync(resolve(packageRoot, path), "utf8")) as unknown;
function sources(): DesignSources {
  return { foundation: json("01.tokens/01.foundation/core.tokens.json"), semantic: json("01.tokens/02.semantic/layout.tokens.json"),
    builder: json("01.tokens/03.builder/page-container.tokens.json"), overrides: {} };
}
function rejectsCode(run: () => unknown, code: string) {
  assert.throws(run, error => error instanceof DesignConfigurationError && error.code === code && !error.message.includes("SENSITIVE_CANARY"));
}
const token = (value: unknown) => ({ $type: "dimension", $value: value });

test("both designs resolve independently, including builder aliases and provenance", () => {
  const one = resolveDesign(sources());
  const two = resolveDesign({ ...sources(), overrides: json("01.tokens/04.designs/design-two/layout.tokens.json") });
  assert.equal(one.layout["layout.page.gutter"], "24px");
  assert.equal(two.layout["layout.page.gutter"], "40px");
  assert.equal(one.variables["--ds-container-padding-inline"], "24px");
  assert.equal(two.variables["--ds-container-padding-inline"], "40px");
  assert.equal(one.provenance["--ds-layout-page-gutter"], "shared semantic");
  assert.equal(two.provenance["--ds-layout-page-gutter"], "design override");
  assert.deepEqual(Object.keys(one.variables), Object.keys(two.variables));
  assert.equal(Object.keys(one.variables).length, 8);
  assert.equal(resolveDesign(sources()).layout["layout.page.gutter"], "24px");
});

test("reject source shape, unsafe and unknown keys without printing rejected values", () => {
  for (const invalid of [null, [], "", 7]) rejectsCode(() => resolveDesign({ ...sources(), overrides: invalid }), "tokens.shape");
  rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.track-count": token("24px") } }), "tokens.key");
  rejectsCode(() => resolveDesign({ ...sources(), overrides: JSON.parse('{"__proto__": {"$type":"dimension","$value":"1px"}}') }), "tokens.key");
  rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.page.gutter": { $type:"colour", $value:"SENSITIVE_CANARY" } } }), "tokens.entry");
  for (const invalid of ["", null, 24]) rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.page.gutter": token(invalid) } }), "tokens.entry");
});

test("literal syntax, finite bounds, zero maxima, units and ordered maxima are enforced", () => {
  for (const invalid of ["-1px", "NaNpx", "Infinitypx", "1em", "calc(1px)", "1px; color:red", "SENSITIVE_CANARY", "4097px"]) {
    rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.page.gutter": token(invalid) } }), "tokens.dimension");
  }
  rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.page.gutter": token("129px") } }), "layout.bounds");
  rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.grid.row-gap": token("9rem") } }), "layout.bounds");
  rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.container.reading-max": token("0rem") } }), "layout.bounds");
  rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.container.reading-max": token("100px") } }), "layout.units");
  rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.container.reading-max": token("81rem") } }), "layout.maxima");
  const builder = sources().builder as Record<string, unknown>;
  rejectsCode(() => resolveDesign({ ...sources(), builder: { ...builder, "container.padding.inline": token("129px") } }), "layout.bounds");
  rejectsCode(() => resolveDesign({ ...sources(), builder: { ...builder, "container.maximum.reading": token("0rem") } }), "layout.bounds");
  rejectsCode(() => resolveDesign({ ...sources(), builder: { ...builder, "container.maximum.reading": token("81rem") } }), "layout.maxima");
  assert.equal(resolveDesign({ ...sources(), overrides: { "layout.grid.row-gap": token("0px") } }).layout["layout.grid.row-gap"], "0px");
});

test("missing roles, alias cycles, missing references, dependency direction and depth are rejected", () => {
  rejectsCode(() => resolveDesign({ ...sources(), semantic: {} }), "layout.missing");
  rejectsCode(() => resolveDesign({ ...sources(), builder: {} }), "layout.missing");
  rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.page.gutter": token("{layout.page.gutter}") } }), "tokens.cycle");
  rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.page.gutter": token("{space.unknown}") } }), "tokens.reference");
  rejectsCode(() => resolveDesign({ ...sources(), overrides: { "layout.page.gutter": token("{container.padding.inline}") } }), "tokens.reference");
  const foundation = Object.fromEntries(Array.from({length:66}, (_,i)=>[`space.n${i}`, token(i===65?"1px":`{space.n${i+1}}`)]));
  rejectsCode(() => resolveDesign({ ...sources(), foundation: { ...(sources().foundation as Record<string, unknown>), ...foundation } }), "tokens.depth");
});

test("registry requires versioned known subsets, unique IDs, a registered default and confined sources", () => {
  const raw = json("01.tokens/04.designs/registry.json") as { schema:string; defaultDesign:string; designs: Record<string, unknown>[] };
  assert.equal(validateRegistry(raw).designs.length, 2);
  rejectsCode(() => validateRegistry({ ...raw, schema:"unknown" }), "registry.shape");
  rejectsCode(() => validateRegistry({ ...raw, designs:[] }), "registry.shape");
  rejectsCode(() => validateRegistry({ ...raw, designs:[raw.designs[0], raw.designs[0]] }), "registry.duplicate");
  rejectsCode(() => validateRegistry({ ...raw, defaultDesign:"SENSITIVE_CANARY" }), "registry.default");
  const entry = raw.designs[0]!;
  rejectsCode(() => validateRegistry({ ...raw, designs:[{...entry,id:"../SENSITIVE_CANARY"}] }), "registry.id");
  rejectsCode(() => validateRegistry({ ...raw, designs:[{...entry,subsets:{layout:{version:2,source:"design-one/layout.tokens.json"}}}] }), "registry.subset");
  rejectsCode(() => validateRegistry({ ...raw, designs:[{...entry,subsets:{layout:{version:1,source:"../../SENSITIVE_CANARY"}}}] }), "registry.source");
  rejectsCode(() => validateRegistry({ ...raw, unexpected:"SENSITIVE_CANARY" }), "tokens.key");
});

test("actual source reader distinguishes inaccessible files from malformed JSON", () => {
  const temp=mkdtempSync(resolve(tmpdir(),"design-source-"));
  try {
    rejectsCode(()=>readSource(resolve(temp,"missing.json"),"fixture"),"source.read-failed");
    writeFileSync(resolve(temp,"bad.json"),"{ SENSITIVE_CANARY");
    rejectsCode(()=>readSource(resolve(temp,"bad.json"),"fixture"),"source.parse-failed");
  } finally { rmSync(temp,{recursive:true}); }
});

test("generator is deterministic, check-only detects staleness and invalid input precedes writes", () => {
  assert.deepEqual(generatedArtifacts(),generatedArtifacts());
  const temp=mkdtempSync(resolve(tmpdir(),"design-generation-"));
  try {
    cpSync(resolve(packageRoot,"01.tokens"),resolve(temp,"01.tokens"),{recursive:true});
    assert.equal(buildTokens("check",temp),0);
    writeFileSync(resolve(temp,"01.tokens/generated/tokens.css"),"SENSITIVE_CANARY");
    rejectsCode(()=>buildTokens("check",temp),"output.stale");
    assert.equal(readFileSync(resolve(temp,"01.tokens/generated/tokens.css"),"utf8"),"SENSITIVE_CANARY");
    const collision = resolve(temp, `01.tokens/generated/.tokens.css.${process.pid}.tmp`);
    writeFileSync(collision, "SENSITIVE_CANARY");
    rejectsCode(()=>buildTokens("write",temp),"output.write-failed");
    assert.equal(readFileSync(collision,"utf8"),"SENSITIVE_CANARY");
    assert.equal(readFileSync(resolve(temp,"01.tokens/generated/tokens.css"),"utf8"),"SENSITIVE_CANARY");
    rmSync(collision);
    assert.equal(buildTokens("write",temp),1);
    assert.equal(buildTokens("write",temp),0);
    writeFileSync(resolve(temp,"01.tokens/04.designs/design-two/layout.tokens.json"),'{"layout.page.gutter":{"$type":"dimension","$value":"-1px"}}');
    const before=readFileSync(resolve(temp,"01.tokens/generated/tokens.css"),"utf8");
    rejectsCode(()=>buildTokens("write",temp),"tokens.dimension");
    assert.equal(readFileSync(resolve(temp,"01.tokens/generated/tokens.css"),"utf8"),before);
    writeFileSync(resolve(temp,"01.tokens/04.designs/design-two/layout.tokens.json"),"{}");
    rmSync(resolve(temp,"01.tokens/generated/tokens.css"));
    mkdirSync(resolve(temp,"01.tokens/generated/tokens.css"));
    rejectsCode(()=>buildTokens("write",temp),"output.write-failed");
  } finally { rmSync(temp,{recursive:true}); }
});

