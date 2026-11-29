import assert from "node:assert/strict";
import test from "node:test";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { resolveTypography } from "../02.resolvers/resolveTypography.js";
import { buildTokens, generatedArtifacts, generatedTokenDocumentation } from "../02.resolvers/buildTokens.js";
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import { validateRegistry } from "../01.tokens/schema/design-registry.schema.js";
import { typographyFields } from "../01.tokens/schema/typography.schema.js";
import { genericFamilies, validateFontFamilies } from "../01.tokens/schema/font-families.schema.js";
import {
  Heading, Text, Code, Quote, List, ListItem, DesignProvider, LayoutInputError,
  type HeadingLevel, type HeadingVariant, type TextVariant, type ListProps, type ListItemProps,
} from "../index.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const json = (file: string): unknown => JSON.parse(readFileSync(resolve(root, file), "utf8")) as unknown;
const token = ($type: string, $value: unknown) => ({ $type, $value });
function sources() { return { foundation: json("01.tokens/01.foundation/typography.tokens.json"),
  families: json("01.tokens/01.foundation/font-families.json"),
  semantic: json("01.tokens/02.semantic/typography.tokens.json"), overrides: {} as unknown }; }
function rejects(run: () => unknown, code: string) {
  assert.throws(run, error => (error instanceof DesignConfigurationError || error instanceof LayoutInputError) &&
    error.code === code && !error.message.includes("SENSITIVE_CANARY"));
}
const catalogue = (stack: unknown) => ({ schema: "kanbien.font-families/v1", profiles: [{ id: "sample", stack }] });
test("font profiles serialize named alternatives separately from generic families", () => {
  const fonts = validateFontFamilies(sources().families);
  assert.equal(fonts.profiles.length, 250);
  assert.equal(fonts.profiles.find(profile => profile.id === "system-mono")!.cssFamily,
    'ui-monospace, "SFMono-Regular", "Consolas", monospace');
  for (const generic of genericFamilies) {
    const profile = validateFontFamilies(catalogue([{ generic }])).profiles[0]!;
    assert.equal(profile.cssFamily, generic);
  }
  assert.equal(validateFontFamilies(catalogue([{ family: "serif" }, { family: "École Sans" }, { family: "O'Brien" }, { generic: "serif" }]))
    .profiles[0]!.cssFamily, '"serif", "École Sans", "O\'Brien", serif');
});
test("font profile envelopes, identity, entry shape, bounds and duplicates are checked", () => {
  for (const raw of [null, [], 1, "SENSITIVE_CANARY"]) rejects(() => validateFontFamilies(raw), "tokens.shape");
  for (const raw of [{}, { schema: "unknown", profiles: [] }, { schema: "kanbien.font-families/v1", profiles: [] },
    { schema: "kanbien.font-families/v1", profiles: Array.from({length:257},(_,i)=>({id:`font-${i}`,stack:[{generic:"serif"}]})) }]) {
    rejects(() => validateFontFamilies(raw), "fonts.schema");
  }
  assert.equal(validateFontFamilies({schema:"kanbien.font-families/v1",
    profiles:Array.from({length:256},(_,i)=>({id:`font-${i}`,stack:[{generic:"serif"}]}))}).profiles.length,256);
  rejects(() => validateFontFamilies({ ...catalogue([{generic:"serif"}]), unexpected: true }), "tokens.key");
  const profile = { id: "sample", stack: [{generic:"serif"}] };
  rejects(() => validateFontFamilies({schema:"kanbien.font-families/v1",profiles:[profile,profile]}), "fonts.duplicate");
  for (const id of [undefined, "", "../SENSITIVE_CANARY", "a".repeat(49), 4]) {
    rejects(() => validateFontFamilies({schema:"kanbien.font-families/v1",profiles:[{...profile,id}]}), "fonts.id");
  }
  for (const stack of [undefined, [], "SENSITIVE_CANARY", [{family:"Georgia"}], Array(17).fill({generic:"serif"}),
    [{generic:"serif"},{generic:"serif"}], [{family:"Georgia"},{family:"georgia"},{generic:"serif"}], [{}],
    [{family:"Georgia",generic:"serif"}]]) rejects(() => validateFontFamilies(catalogue(stack)), "fonts.stack");
  rejects(() => validateFontFamilies(catalogue([null])), "tokens.shape");
  rejects(() => validateFontFamilies(catalogue([{generic:"serif",url:"SENSITIVE_CANARY"}])), "tokens.key");
  rejects(() => validateFontFamilies(JSON.parse('{"__proto__":{},"schema":"kanbien.font-families/v1","profiles":[]}')), "tokens.key");
});
test("unsafe named families and unknown generic keywords fail without leaking rejected values", () => {
  for (const family of ["", " Georgia", "Georgia ", "SENSITIVE_CANARY; color:red", "url(SENSITIVE_CANARY)",
    "var(SENSITIVE_CANARY)", 'SENSITIVE_CANARY"', "SENSITIVE_CANARY\\escape", "SENSITIVE_CANARY\n", "a".repeat(97), 4]) {
    rejects(() => validateFontFamilies(catalogue([{family},{generic:"serif"}])), "fonts.family");
  }
  for (const generic of ["SENSITIVE_CANARY", "inherit", "unset", null, "serif; color:red"]) {
    rejects(() => validateFontFamilies(catalogue([{generic}])), "fonts.generic");
  }
});
test("font references come from data, including new catalogue IDs, not hardcoded resolver stacks", () => {
  const families = sources().families as {schema:string;profiles:unknown[]};
  const configured = { ...families, profiles: [...families.profiles, {id:"custom-body",stack:[{family:"Sample Sans"},{generic:"sans-serif"}]}] };
  const variables = resolveTypography({ ...sources(), families: configured,
    overrides:{"typography.paragraph.font-family":token("fontFamily","custom-body")} }).variables;
  assert.equal(variables["--ds-typography-paragraph-font-family"], '"Sample Sans", sans-serif');
  assert.equal(variables["--ds-typography-title-font-family"], "system-ui, sans-serif");
  rejects(() => resolveTypography({...sources(),overrides:{"typography.paragraph.font-family":token("fontFamily","unknown-profile")}}), "fonts.reference");
  rejects(() => resolveTypography({...sources(),families:null}), "tokens.shape");
});
test("all roles require family, style, tracking and kerning and independently resolve overrides", () => {
  const semantic = sources().semantic as Record<string,unknown>;
  for (const field of Object.keys(typographyFields).filter(key=>/\.(font-family|font-style|letter-spacing|font-kerning)$/.test(key))) {
    const incomplete = {...semantic}; delete incomplete[field];
    rejects(() => resolveTypography({...sources(),semantic:incomplete}), "typography.missing");
  }
  const one = resolveTypography({...sources(),overrides:{
    "typography.title.font-family":token("fontFamily","generic-cursive"),
    "typography.title.font-style":token("fontStyle","oblique"),
    "typography.title.font-weight":token("fontWeight",625.5),
    "typography.title.letter-spacing":token("letterSpacing","-0.025em"),
    "typography.title.font-kerning":token("fontKerning","normal"),
  }});
  assert.equal(one.variables["--ds-typography-title-font-family"],"cursive");
  assert.equal(one.variables["--ds-typography-title-font-style"],"oblique");
  assert.equal(one.variables["--ds-typography-title-font-weight"],"625.5");
  assert.equal(one.variables["--ds-typography-title-letter-spacing"],"-0.025em");
  assert.equal(one.variables["--ds-typography-title-font-kerning"],"normal");
  assert.equal(resolveTypography(sources()).variables["--ds-typography-title-font-style"],"normal");
  assert.equal(resolveTypography(sources()).variables["--ds-typography-quote-font-style"],"italic");
});
test("numeric and absolute keyword weights normalize while relative/reset/unsafe choices fail", () => {
  for(const [value,expected] of [[1,"1"],[1000,"1000"],[375.5,"375.5"],[650,"650"],["normal","400"],["bold","700"]] as const) {
    assert.equal(resolveTypography({...sources(),overrides:{"typography.title.font-weight":token("fontWeight",value)}})
      .variables["--ds-typography-title-font-weight"],expected);
  }
  for(const value of [0,-1,1000.1,NaN,Infinity,"400","lighter","bolder","inherit","initial","revert","revert-layer","unset",null]) {
    rejects(()=>resolveTypography({...sources(),overrides:{"typography.title.font-weight":token("fontWeight",value)}}),"typography.value");
  }
  for(const [field,type,values] of [
    ["font-style","fontStyle",["normal","italic","oblique"]],
    ["font-kerning","fontKerning",["auto","normal","none"]],
    ["letter-spacing","letterSpacing",["-0.05em","0em","0.2em"]],
  ] as const) for(const value of values) assert.equal(resolveTypography({...sources(),overrides:{[`typography.title.${field}`]:token(type,value)}})
    .variables[`--ds-typography-title-${field}`],value);
  for(const [field,type,value] of [["font-style","fontStyle","oblique 20deg"],["font-kerning","fontKerning","inherit"],
    ["letter-spacing","letterSpacing","-0.051em"],["letter-spacing","letterSpacing","0.201em"],
    ["letter-spacing","letterSpacing","1px"],["letter-spacing","letterSpacing","calc(1em)"]] as const) {
    rejects(()=>resolveTypography({...sources(),overrides:{[`typography.title.${field}`]:token(type,value)}}),"typography.value");
  }
});
test("font-source failures preserve every generated output and distinguish read/parse/validation", () => {
  const temp = mkdtempSync(resolve(tmpdir(),"font-generation-"));
  try {
    cpSync(resolve(root,"01.tokens"),resolve(temp,"01.tokens"),{recursive:true});
    const outputs=Object.keys(generatedArtifacts());
    const before=outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8"));
    const profileFile=resolve(temp,"01.tokens/01.foundation/font-families.json");
    for(const [contents,code] of [["{SENSITIVE_CANARY","source.parse-failed"],
      [JSON.stringify(catalogue([{family:"url(SENSITIVE_CANARY)"},{generic:"serif"}])) ,"fonts.family"]] as const) {
      writeFileSync(profileFile,contents);
      rejects(()=>buildTokens("write",temp),code);
      assert.deepEqual(outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8")),before);
    }
    rmSync(profileFile);
    rejects(()=>buildTokens("write",temp),"source.read-failed");
    assert.deepEqual(outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8")),before);
  } finally {rmSync(temp,{recursive:true});}
});
test("typography designs resolve complete isolated profiles with safe families and provenance", () => {
  const one = resolveTypography(sources());
  const two = resolveTypography({ ...sources(), overrides: json("01.tokens/04.designs/design-two/typography.tokens.json") });
  assert.equal(Object.keys(one.variables).length, Object.keys(typographyFields).length);
  assert.deepEqual(Object.keys(one.variables), Object.keys(two.variables));
  assert.equal(one.variables["--ds-typography-title-font-size"], "3rem");
  assert.equal(two.variables["--ds-typography-title-font-size"], "3.5rem");
  assert.equal(one.variables["--ds-typography-family-body"], "system-ui, sans-serif");
  assert.equal(two.variables["--ds-typography-family-body"], 'ui-serif, "Georgia", serif');
  assert.equal(two.provenance["--ds-typography-title-font-size"], "design override");
  assert.equal(one.provenance["--ds-typography-title-font-size"], "shared semantic");
  assert.deepEqual(resolveTypography(sources()).variables, one.variables);
});
test("typography rejects malformed shape, unknown roles/types and unsafe literal CSS", () => {
  for (const overrides of [null, [], 1, "SENSITIVE_CANARY"]) rejects(() => resolveTypography({ ...sources(), overrides }), "tokens.shape");
  rejects(() => resolveTypography({ ...sources(), overrides: { "typography.unknown.font-size": token("dimension", "1rem") } }), "tokens.key");
  rejects(() => resolveTypography({ ...sources(), overrides: JSON.parse('{"__proto__":{}}') }), "tokens.key");
  rejects(() => resolveTypography({ ...sources(), overrides: { "typography.title.font-size": token("number", 1) } }), "typography.type");
  for (const value of ["", "16px", "1em", "-1rem", "calc(1rem)", "1rem;color:red", "SENSITIVE_CANARY"]) {
    rejects(() => resolveTypography({ ...sources(), overrides: { "typography.title.font-size": token("dimension", value) } }), "typography.value");
  }
  rejects(() => resolveTypography({ ...sources(), overrides: { "typography.family.body": token("fontFamily", "url(SENSITIVE_CANARY)") } }), "typography.value");
  rejects(() => resolveTypography({ ...sources(), overrides: { "typography.title.font-weight": token("fontWeight", 1001) } }), "typography.value");
  rejects(() => resolveTypography({ ...sources(), overrides: { "typography.title.line-height": token("number", Infinity) } }), "typography.value");
});
test("typography requires every default and enforces role bounds after alias resolution", () => {
  rejects(() => resolveTypography({ ...sources(), semantic: {} }), "typography.missing");
  const invalid = [
    ["typography.title.font-size", "dimension", "0.5rem"],
    ["typography.paragraph.line-height", "number", 1.2],
    ["typography.quote.line-height", "number", 1.2],
    ["typography.title.line-height", "number", 3],
    ["typography.paragraph.space-after", "dimension", "4rem"],
    ["typography.list.indent", "dimension", "0rem"],
    ["typography.list.item-gap", "dimension", "2rem"],
    ["typography.code.padding", "dimension", "3rem"],
  ] as const;
  for (const [key, type, value] of invalid) rejects(() => resolveTypography({ ...sources(), overrides: { [key]: token(type, value) } }), "typography.bounds");
  rejects(() => resolveTypography({ ...sources(), overrides: { "typography.eyebrow.letter-spacing": token("letterSpacing", "0.3em") } }), "typography.value");
  assert.equal(resolveTypography({ ...sources(), overrides: { "typography.paragraph.space-after": token("dimension", "0rem") } }).variables["--ds-typography-paragraph-space-after"], "0rem");
});
test("typography alias graph rejects cycles, missing references, wrong layers/types and depth", () => {
  rejects(() => resolveTypography({ ...sources(), overrides: { "typography.title.font-size": token("dimension", "{typography.title.font-size}") } }), "tokens.cycle");
  for (const alias of ["{font.missing.size}", "{layout.page.gutter}", "{container.padding.inline}"]) {
    rejects(() => resolveTypography({ ...sources(), overrides: { "typography.title.font-size": token("dimension", alias) } }), "tokens.reference");
  }
  rejects(() => resolveTypography({ ...sources(), overrides: { "typography.title.font-size": token("dimension", "{font.weight.bold}") } }), "typography.type");
  const foundation = sources().foundation as Record<string, unknown>;
  rejects(() => resolveTypography({ ...sources(), foundation: { ...foundation, "font.bad.alias": token("dimension", "{typography.title.font-size}") } }), "tokens.reference");
  const chain = Object.fromEntries(Array.from({ length: 66 }, (_, i) => [`font.chain.n${i}`, token("dimension", i === 65 ? "1rem" : `{font.chain.n${i + 1}}`)]));
  rejects(() => resolveTypography({ ...sources(), foundation: { ...foundation, ...chain } }), "tokens.depth");
});
test("registry v2 requires layout 1 and typography 4 with confined sources", () => {
  const raw = json("01.tokens/04.designs/registry.json") as { schema: string; designs: { subsets: Record<string, unknown> }[] };
  assert.equal(validateRegistry(raw).schema, "kanbien.design-registry/v2");
  rejects(() => validateRegistry({ ...raw, schema: "kanbien.design-registry/v1" }), "registry.shape");
  const entry = raw.designs[0]!;
  rejects(() => validateRegistry({ ...raw, designs: [{ ...entry, subsets: { layout: entry.subsets.layout } }] }), "tokens.shape");
  rejects(() => validateRegistry({ ...raw, designs: [{ ...entry, subsets: { ...entry.subsets, typography: { version: 1, source: "design-one/typography.tokens.json" } } }] }), "registry.subset");
  rejects(() => validateRegistry({ ...raw, designs: [{ ...entry, subsets: { ...entry.subsets, typography: { version: 4, source: "../SENSITIVE_CANARY" } } }] }), "registry.source");
});
test("actual generator emits fourteen deterministic artifacts and rejects invalid typography before writes", () => {
  const artifacts = generatedArtifacts();
  assert.equal(Object.keys(artifacts).length, 14);
  assert.ok(!Object.hasOwn(artifacts, "token-docs.json"));
  assert.deepEqual(artifacts, generatedArtifacts());
  assert.match(artifacts["typography-roles.ts"]!, /headingVariants/);
  const docs = generatedTokenDocumentation();
  assert.equal(docs.schema, "kanbien.resolved-design/v7");
  for (const design of docs.designs) assert.ok(Object.hasOwn(design.variables, "--ds-typography-helper-font-size"));
  const temp = mkdtempSync(resolve(tmpdir(), "typography-generation-"));
  try {
    cpSync(resolve(root, "01.tokens"), resolve(temp, "01.tokens"), { recursive: true });
    assert.equal(buildTokens("check", temp), 0);
    assert.equal(buildTokens("write", temp), 0);
    assert.equal(existsSync(resolve(temp, "01.tokens/generated/token-docs.json")), false);
    const css = readFileSync(resolve(temp, "01.tokens/generated/tokens.css"), "utf8");
    writeFileSync(resolve(temp, "01.tokens/04.designs/design-two/typography.tokens.json"), JSON.stringify({ "typography.title.font-size": token("dimension", "0rem") }));
    rejects(() => buildTokens("write", temp), "typography.bounds");
    assert.equal(readFileSync(resolve(temp, "01.tokens/generated/tokens.css"), "utf8"), css);
    rmSync(resolve(temp, "01.tokens/04.designs/design-two/typography.tokens.json"));
    rejects(() => buildTokens("check", temp), "source.read-failed");
  } finally { rmSync(temp, { recursive: true }); }
});
test("typography public components preserve native tags and escape code content", () => {
  const html = renderToStaticMarkup(<><Heading level={2} variant="title">A title</Heading>
    <Text variant="subtitle">A subtitle</Text><Text variant="eyebrow">An eyebrow</Text>
    <Code>{"<script>example</script>"}</Code><Code block label="Example source">{"const answer = 42;"}</Code>
    <Quote cite="https://example.test/work">A quotation</Quote></>);
  assert.match(html, /<h2[^>]*data-typography-role="title"/);
  assert.match(html, /<p[^>]*data-typography-role="subtitle"/);
  assert.match(html, /&lt;script&gt;example&lt;\/script&gt;/);
  assert.match(html, /<pre[^>]*role="region"[^>]*aria-label="Example source"[^>]*tabindex="0"/);
  assert.match(html, /<blockquote[^>]*cite="https:\/\/example.test\/work"/);
  for (const level of [1, 2, 3, 4, 5, 6] as const) assert.match(renderToStaticMarkup(<Heading level={level}>Heading</Heading>), new RegExp(`^<h${level} `));
});
test("unchecked typography props fail with closed errors and no content echo", () => {
  for (const level of [0, 7, 1.5, NaN]) rejects(() => renderToStaticMarkup(<Heading level={level as HeadingLevel}>SENSITIVE_CANARY</Heading>), "typography.level");
  for (const variant of ["SENSITIVE_CANARY", null, false, 0]) {
    rejects(() => renderToStaticMarkup(<Heading level={1} variant={variant as HeadingVariant}>Text</Heading>), "typography.variant");
  }
  rejects(() => renderToStaticMarkup(<Text variant={"SENSITIVE_CANARY" as TextVariant}>Text</Text>), "typography.variant");
  rejects(() => renderToStaticMarkup(<Code block label=" ">Text</Code>), "typography.code");
  rejects(() => renderToStaticMarkup(<Code>{7 as unknown as string}</Code>), "typography.code");
  for (const start of [0, -1, 1.5, Infinity]) rejects(() => renderToStaticMarkup(<List kind="ordered" start={start}><ListItem>Text</ListItem></List>), "typography.start");
  rejects(() => renderToStaticMarkup(<List {...({ kind: "unordered", start: 2 } as unknown as ListProps)}><ListItem>Text</ListItem></List>), "typography.start");
  rejects(() => renderToStaticMarkup(<List>{"SENSITIVE_CANARY" as unknown as React.ReactElement<ListItemProps>}</List>), "typography.list");
});
function nested(kind: "ordered" | "unordered", remaining: number): React.ReactElement {
  return <List kind={kind}><ListItem>Item {remaining}
    {remaining > 1 && <DesignProvider design="design-two">{nested(kind, remaining - 1)}</DesignProvider>}
  </ListItem><ListItem>Another item</ListItem></List>;
}
test("native list markers repeat through two cycles, ignoring design boundaries and resetting roots", () => {
  const unordered = renderToStaticMarkup(nested("unordered", 8));
  assert.deepEqual([...unordered.matchAll(/data-list-marker="([^"]+)"/g)].map(m => m[1]), ["disc", "circle", "square", "hollow-square", "disc", "circle", "square", "hollow-square"]);
  const ordered = renderToStaticMarkup(nested("ordered", 6));
  assert.deepEqual([...ordered.matchAll(/data-list-marker="([^"]+)"/g)].map(m => m[1]), ["decimal", "lower-alpha", "lower-roman", "decimal", "lower-alpha", "lower-roman"]);
  assert.equal((ordered.match(/<ol /g) ?? []).length, 6);
  const reset = renderToStaticMarkup(<><List kind="ordered" start={3}><ListItem>Outer
    <List><ListItem>Inner</ListItem></List></ListItem></List><List><ListItem>Adjacent</ListItem></List></>);
  assert.equal((reset.match(/data-list-depth="1"/g) ?? []).length, 3);
  assert.match(reset, /<ol[^>]*start="3"/);
});
