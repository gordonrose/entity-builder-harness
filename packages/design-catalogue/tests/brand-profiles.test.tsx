import assert from "node:assert/strict";
import test from "node:test";
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { DesignProvider, Text, brandProfiles, brandTypographyOptions, fontCurations, LayoutInputError, typographyCalibrations } from "../index.js";
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import { validateFontCatalogue } from "../01.tokens/schema/font-catalogue.schema.js";
import { validateTypographyPresets } from "../01.tokens/schema/typography-presets.schema.js";
import { brandIsEmotional, validateBrandProfiles, validateBrandRegistry, validateBrandSelection, type BrandSelection } from "../01.tokens/schema/brand-profiles.schema.js";
import { validateRegistry } from "../01.tokens/schema/design-registry.schema.js";
import { resolveBrandTypography } from "../02.resolvers/resolveBrandTypography.js";
import { generatedArtifacts, buildTokens } from "../02.resolvers/buildTokens.js";
import { expandBrandProfiles } from "../02.resolvers/expandBrandProfiles.js";
import { validateBrandRecipes } from "../01.tokens/schema/brand-recipes.schema.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const json = <T = unknown,>(file: string): T => JSON.parse(readFileSync(resolve(root, "01.tokens", file), "utf8")) as T;
const source = () => ({ families: json("01.foundation/font-families.json"), foundation: json("01.foundation/typography.tokens.json"),
  semantic: json("02.semantic/typography.tokens.json"), overrides: {} });
function inputs() {
  const families = source().families;
  const catalogue = validateFontCatalogue(json("01.foundation/font-catalogue.json"), families);
  const presets = validateTypographyPresets(json("01.foundation/typography-presets.json"));
  const legacyIds = validateBrandRegistry(json("05.brand-profiles/registry.json"));
  const legacyRaw = legacyIds.map(id => json<Record<string, unknown>>(`05.brand-profiles/profiles/${id}.json`));
  const recipes = json("05.brand-profiles/spectrum-recipes.json");
  const profiles = expandBrandProfiles(legacyRaw,legacyIds,recipes,catalogue,presets);
  const raw = profiles as unknown as Record<string,unknown>[];
  return { catalogue, presets, ids:profiles.map(profile=>profile.id), raw, profiles, legacyIds, legacyRaw, recipes };
}
function rejects(run: () => unknown, code?: string) {
  assert.throws(run, error => (error instanceof DesignConfigurationError || error instanceof LayoutInputError) &&
    (!code || error.code === code) && !error.message.includes("SENSITIVE_CANARY"));
}
test("all 625 five-position combinations and every permitted tuple equal direct resolution", () => {
  const { profiles, presets } = inputs();
  assert.equal(profiles.length, 625);
  assert.equal(brandProfiles.length, 625);
  assert.equal(new Set(profiles.map(profile => Object.values(profile.spectra).join("/"))).size, 625);
  let count = 0;
  const sources=source();
  const artifacts=generatedArtifacts();
  const docs=JSON.parse(artifacts["token-docs.json"]!) as {brandRules:{base:Record<string,string>;profiles:Record<string,Record<string,string>>;headings:Record<string,Record<string,string>>;bodies:Record<string,Record<string,string>>;banners:Record<string,Record<string,string>>;presets:Record<string,Record<string,string>>}};
  const rules=docs.brandRules;
  for (const profile of profiles) for (const pairing of profile.pairings) for (const preset of profile.allowedPresets) {
    const result = resolveBrandTypography(sources, profiles, presets, { profile: profile.id, pairing: pairing.id, preset });
    assert.equal(Object.keys(result.variables).length, 128);
    assert.equal(result.values["typography.title.font-family"]!.$value, pairing.heading);
    assert.equal(result.variables["--ds-typography-title-font-weight"], String(profile.headingWeight));
    assert.equal(result.variables["--ds-typography-paragraph-line-height"], String(profile.bodyLeading));
    assert.equal(result.variables["--ds-typography-quote-font-style"], brandIsEmotional(profile.spectra.motivation) ? "italic" : "normal");
    assert.deepEqual({...rules.base,...rules.profiles[profile.id],...rules.headings[pairing.heading],...rules.bodies[pairing.body],...rules.banners[pairing.banner+"--"+pairing.bannerWeight],...rules.presets[preset]},result.variables);
    assert.equal(result.values["typography.banner.font-family"]!.$value,pairing.banner);
    assert.equal(result.variables["--ds-typography-banner-font-weight"],String(pairing.bannerWeight));
    count++;
  }
  assert.equal(brandTypographyOptions.length, count);
  assert.deepEqual(artifacts, generatedArtifacts());
  assert.ok(Buffer.byteLength(artifacts["tokens.css"]!)<350_000);
  assert.ok(Buffer.byteLength(artifacts["brand-profiles.ts"]!)<450_000);
  assert.ok(Buffer.byteLength(artifacts["token-docs.json"]!)<6_000_000);
  for(const profile of profiles){
    const summary=brandProfiles.find(candidate=>candidate.id===profile.id)!;
    const {schema:_schema,...expected}=profile;
    assert.deepEqual(summary,{...expected,quoteStyle:brandIsEmotional(profile.spectra.motivation)?"italic":"normal"});
    assert.equal(profile.pairings.filter(pair=>pair.recommended).length,3);
    assert.ok(profile.pairings.filter(pair=>pair.recommended).every(pair=>pair.heading!==pair.body));
    assert.ok(profile.pairings.find(pair=>pair.id===profile.defaultPairing)!.recommended);
  }
  const neutral=brandProfiles.find(profile=>profile.id==="voice-2222")!;
  assert.ok(Object.values(neutral.spectra).every(value=>value==="neutral"));
  assert.equal(neutral.label,"Neutral Studio");
});
test("new approved catalogue fonts reach profiles through data rather than a hardcoded family list", () => {
  const data = inputs();
  const families = json<{schema: string; profiles: unknown[]}>("01.foundation/font-families.json");
  families.profiles.push({id:"editorial-sample",stack:[{family:"Editorial Sample"},{generic:"serif"}]});
  const catalogueInput = json<{schema: string; fonts: unknown[]}>("01.foundation/font-catalogue.json");
  catalogueInput.fonts.push({...data.catalogue[0]!,id:"editorial-sample",label:"Editorial Sample"});
  const catalogue = validateFontCatalogue(catalogueInput, families);
  const changed = structuredClone(data.profiles);
  changed.find(profile=>profile.id==="warm-heritage")!.pairings.find(pair=>pair.id==="signature")!.heading="editorial-sample";
  const profiles = validateBrandProfiles(changed,data.ids,catalogue,data.presets);
  const result = resolveBrandTypography({...source(),families},profiles,data.presets,
    {profile:"warm-heritage",pairing:"signature",preset:"quiet"});
  assert.equal(result.variables["--ds-typography-title-font-family"],'\"Editorial Sample\", serif');
});
test("shared support tokens remain authoritative and resolved request capabilities guard generation", () => {
  const data = inputs();
  const foundation = json<Record<string, unknown>>("01.foundation/typography.tokens.json");
  foundation["font.size.code"] = {$type:"dimension",$value:"1.125rem"};
  const result = resolveBrandTypography({...source(),foundation},data.profiles,data.presets,
    {profile:"warm-heritage",pairing:"signature",preset:"quiet"});
  assert.equal(result.variables["--ds-typography-code-font-size"],"1.125rem");
  const temp = mkdtempSync(resolve(tmpdir(),"brand-capability-"));
  try {
    cpSync(resolve(root,"01.tokens"),resolve(temp,"01.tokens"),{recursive:true});
    const outputs=Object.keys(generatedArtifacts(temp));
    const before=outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8"));
    foundation["font.weight.regular"] = {$type:"fontWeight",$value:625.5};
    writeFileSync(resolve(temp,"01.tokens/01.foundation/typography.tokens.json"),JSON.stringify(foundation));
    rejects(()=>buildTokens("write",temp),"catalogue.capability");
    assert.deepEqual(outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8")),before);
  } finally {rmSync(temp,{recursive:true});}
});
test("catalogue validates exact local metadata, references and declared request capabilities", () => {
  const original = json<{schema: string; fonts: Record<string, unknown>[]}>("01.foundation/font-catalogue.json");
  for (const change of [
    (font: Record<string, unknown>) => { font.id = "SENSITIVE_CANARY"; },
    (font: Record<string, unknown>) => { font.weights = []; },
    (font: Record<string, unknown>) => { font.weights = [400, 400]; },
    (font: Record<string, unknown>) => { font.weights = [NaN]; },
    (font: Record<string, unknown>) => { font.weights = [1001]; },
    (font: Record<string, unknown>) => { font.styles = ["oblique"]; },
    (font: Record<string, unknown>) => { font.styles = ["normal", "normal"]; },
    (font: Record<string, unknown>) => { font.delivery = "https://SENSITIVE_CANARY"; },
    (font: Record<string, unknown>) => { font.availability = "guaranteed"; },
    (font: Record<string, unknown>) => { font.url = "SENSITIVE_CANARY"; },
    (font: Record<string, unknown>) => { font.characteristics = []; },
  ]) {
    const raw = structuredClone(original); change(raw.fonts[0]!);
    rejects(() => validateFontCatalogue(raw, source().families));
  }
  rejects(() => validateFontCatalogue({...original, fonts:[original.fonts[0], original.fonts[0]]},source().families), "catalogue.reference");
  rejects(() => validateFontCatalogue({...original,schema:"SENSITIVE_CANARY"},source().families), "catalogue.shape");
  rejects(() => validateFontCatalogue({...original,fonts:[]},source().families), "catalogue.shape");
});
test("preset validation rejects wrong coverage, ordering, lengths and CSS syntax", () => {
  const original = json<{schema: string; presets:{id:string;sizes:unknown[]}[]}>("01.foundation/typography-presets.json");
  for (const sizes of [[], ["6rem"], ["2rem","3rem","2rem","2rem","2rem","2rem","1rem"],
    ["SENSITIVE_CANARY","2rem","2rem","2rem","2rem","2rem","1rem"],
    ["7rem","2rem","2rem","2rem","2rem","2rem","1rem"],
    ["2rem","2rem","2rem","2rem","2rem","2rem","0.75rem"]]) {
    const raw=structuredClone(original); raw.presets[0]!.sizes=sizes;
    rejects(()=>validateTypographyPresets(raw));
  }
  rejects(()=>validateTypographyPresets({...original,presets:original.presets.slice(1)}),"brand.preset");
  rejects(()=>validateTypographyPresets({...original,presets:[original.presets[0],...original.presets.slice(0,3)]}),"brand.preset");
});
test("profile coverage, defaults, references, constraints and malformed shapes fail closed", () => {
  const data=inputs();
  for(const ids of [data.legacyIds.slice(1), [...data.legacyIds.slice(1),data.legacyIds[1]], [...data.legacyIds.slice(1),"../SENSITIVE_CANARY"]]) {
    rejects(()=>validateBrandRegistry({schema:"kanbien.brand-profile-sources/v2",profiles:ids,recipes:"spectrum-recipes.json"}),"brand.coverage");
  }
  for(const change of [
    (profile:Record<string,unknown>)=>{profile.schema="SENSITIVE_CANARY";},
    (profile:Record<string,unknown>)=>{profile.spectra={};},
    (profile:Record<string,unknown>)=>{profile.spectra=data.raw[1]!.spectra;},
    (profile:Record<string,unknown>)=>{profile.defaultPairing="SENSITIVE_CANARY";},
    (profile:Record<string,unknown>)=>{profile.defaultPairing="signature";},
    (profile:Record<string,unknown>)=>{profile.pairings=[];},
    (profile:Record<string,unknown>)=>{profile.pairings=[{id:"signature",label:"Sample",heading:["system-serif"],body:"system-sans"}];},
    (profile:Record<string,unknown>)=>{profile.pairings=[{id:"signature",label:"Sample",heading:"SENSITIVE_CANARY",body:"system-sans"}];},
    (profile:Record<string,unknown>)=>{profile.allowedPresets=[];},
    (profile:Record<string,unknown>)=>{profile.defaultPreset="SENSITIVE_CANARY";},
    (profile:Record<string,unknown>)=>{profile.headingWeight=NaN;},
    (profile:Record<string,unknown>)=>{profile.allowedHeadingWeights=[1001];},
    (profile:Record<string,unknown>)=>{profile.headingTracking="0em; SENSITIVE_CANARY";},
    (profile:Record<string,unknown>)=>{profile.bodyLeading=1.2;},
    (profile:Record<string,unknown>)=>{profile.extra="SENSITIVE_CANARY";},
  ]) {
    const raw=structuredClone(data.raw);change(raw[0]!);
    rejects(()=>validateBrandProfiles(raw,data.ids,data.catalogue,data.presets));
  }
  const catalogue=structuredClone(data.catalogue); catalogue.find(font=>font.id==="system-serif")!.styles=["normal"];
  rejects(()=>validateBrandProfiles(data.raw,data.ids,catalogue,data.presets),"catalogue.capability");
  catalogue.find(font=>font.id==="system-serif")!.styles=["normal","italic"];
  catalogue.find(font=>font.id==="system-serif")!.weights=[400];
  rejects(()=>validateBrandProfiles(data.raw,data.ids,catalogue,data.presets),"catalogue.capability");
});
test("selection rejects unknown tuples, absent fields, arrays and unsafe/extra data", () => {
  const { profiles }=inputs();
  for(const raw of [null,[],{}, {profile:"SENSITIVE_CANARY",pairing:"signature",preset:"quiet"},
    {profile:"trusted-institution",pairing:"signature",preset:"dramatic"},
    {profile:"trusted-institution",pairing:"signature",preset:["quiet"]},
    {profile:"trusted-institution",pairing:"signature",preset:"quiet",extra:"SENSITIVE_CANARY"}]) {
    rejects(()=>validateBrandSelection(raw,profiles));
    rejects(()=>renderToStaticMarkup(<DesignProvider typography={raw as BrandSelection as never}><Text>SENSITIVE_CANARY</Text></DesignProvider>),"brand.selection");
  }
  const html=renderToStaticMarkup(<DesignProvider typography={{profile:"warm-heritage",pairing:"signature",preset:"quiet"}}><Text>Sample</Text></DesignProvider>);
  assert.match(html,/data-ds-typography="warm-heritage--signature--quiet"/);
  assert.doesNotMatch(renderToStaticMarkup(<DesignProvider><Text>Sample</Text></DesignProvider>),/data-ds-typography/);
});
test("profile overrides are checked after alias resolution and cannot change protected fields", () => {
  const {profiles,presets}=inputs();
  const selection={profile:"warm-heritage",pairing:"signature",preset:"quiet"};
  const token=($type:string,$value:string|number)=>({$type,$value});
  const accepted=resolveBrandTypography({...source(),overrides:{
    "typography.title.font-weight":token("fontWeight",500),
    "typography.paragraph.line-height":token("number",1.7),
  }},profiles,presets,selection);
  assert.equal(accepted.variables["--ds-typography-title-font-weight"],"500");
  assert.equal(accepted.provenance["--ds-typography-title-font-weight"],"design override");
  for (const overrides of [
    {"typography.title.font-weight":token("fontWeight",900)},
    {"typography.paragraph.font-family":token("fontFamily","system-serif")},
    {"typography.title.font-weight":token("fontWeight","{font.weight.bold}")},
    {"typography.title.font-size":token("dimension","6rem")},
    {"typography.paragraph.line-height":token("number",1.55)},
    {"typography.list.indent":token("dimension","3rem")},
    {"typography.quote.font-style":token("fontStyle","normal")},
  ]) rejects(()=>resolveBrandTypography({...source(),overrides},profiles,presets,selection),"brand.constraint");
  rejects(()=>resolveBrandTypography({...source(),overrides:null},profiles,presets,selection),"tokens.shape");
});
test("explicit registered brand adoption resolves real sources, preserves layout and rejects bypass before writes", () => {
  const temp=mkdtempSync(resolve(tmpdir(),"brand-adoption-"));
  try {
    cpSync(resolve(root,"01.tokens"),resolve(temp,"01.tokens"),{recursive:true});
    const registry=json<{schema:string;designs:{subsets:Record<string,unknown>}[]}>("04.designs/registry.json");
    const bad=structuredClone(registry);bad.designs[0]!.subsets.brand={version:1,source:"../SENSITIVE_CANARY"};
    rejects(()=>validateRegistry(bad),"registry.source");
    bad.designs[0]!.subsets.brand={version:2,source:"design-one/brand.json"};
    rejects(()=>validateRegistry(bad),"registry.subset");
    registry.designs[0]!.subsets.brand={version:1,source:"design-one/brand.json"};
    writeFileSync(resolve(temp,"01.tokens/04.designs/registry.json"),JSON.stringify(registry));
    writeFileSync(resolve(temp,"01.tokens/04.designs/design-one/brand.json"),JSON.stringify({profile:"warm-heritage",pairing:"signature",preset:"quiet"}));
    writeFileSync(resolve(temp,"01.tokens/04.designs/design-one/typography.tokens.json"),"{}");
    const docs=JSON.parse(generatedArtifacts(temp)["token-docs.json"]!) as {designs:{variables:Record<string,string>;provenance:Record<string,string>}[]};
    assert.equal(docs.designs[0]!.variables["--ds-typography-title-font-size"],"2.5rem");
    assert.equal(docs.designs[0]!.variables["--ds-layout-page-gutter"],"24px");
    assert.equal(docs.designs[0]!.provenance["--ds-typography-title-font-size"],"brand profile");
    buildTokens("write",temp);
    const outputs=Object.keys(generatedArtifacts(temp));
    const before=outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8"));
    writeFileSync(resolve(temp,"01.tokens/04.designs/design-one/typography.tokens.json"),JSON.stringify({
      "typography.title.font-weight":{$type:"fontWeight",$value:"{font.weight.bold}"}
    }));
    rejects(()=>buildTokens("write",temp),"brand.constraint");
    assert.deepEqual(outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8")),before);
  } finally {rmSync(temp,{recursive:true});}
});
test("profile read, parse and validation failures leave all generated artifacts untouched", () => {
  const temp=mkdtempSync(resolve(tmpdir(),"brand-failure-"));
  try {
    cpSync(resolve(root,"01.tokens"),resolve(temp,"01.tokens"),{recursive:true});
    const outputs=Object.keys(generatedArtifacts(temp));
    const before=outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8"));
    const file=resolve(temp,"01.tokens/05.brand-profiles/profiles/warm-heritage.json");
    for(const [text,code] of [["{SENSITIVE_CANARY","source.parse-failed"],["{}","brand.reference"]] as const) {
      writeFileSync(file,text);rejects(()=>buildTokens("write",temp),code);
      assert.deepEqual(outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8")),before);
    }
    rmSync(file);rejects(()=>buildTokens("write",temp),"source.read-failed");
    assert.deepEqual(outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8")),before);
  } finally {rmSync(temp,{recursive:true});}
});

test("recipe tables reject holes, duplicates, unsafe text, wrong positions and unsupported reading faces",()=>{
  const data=inputs();
  for(const change of [
    (raw:Record<string,unknown>)=>{raw.schema="kanbien.brand-recipes/v1";},
    (raw:Record<string,unknown>)=>{raw.extra="SENSITIVE_CANARY";},
    (raw:Record<string,unknown>)=>{raw.marketingRecipes=[];},
    (raw:Record<string,unknown>)=>{const cells=raw.marketingRecipes as Record<string,unknown>[];cells[1]=structuredClone(cells[0]!);},
    (raw:Record<string,unknown>)=>{(raw.marketingRecipes as Record<string,unknown>[])[0]!.quietBrand=["SENSITIVE_CANARY","inter","lora"];},
    (raw:Record<string,unknown>)=>{(raw.marketingWeights as Record<string,unknown>).bungee=700;},
    (raw:Record<string,unknown>)=>{delete (raw.marketingWeights as Record<string,unknown>).bungee;},
    (raw:Record<string,unknown>)=>{raw.headingRecipes=(raw.headingRecipes as unknown[]).slice(1);},
    (raw:Record<string,unknown>)=>{raw.emotionalHeadingRecipes=(raw.emotionalHeadingRecipes as unknown[]).slice(1);},
    (raw:Record<string,unknown>)=>{(raw.emotionalHeadingRecipes as Record<string,unknown>[])[0]!.headingTracking="SENSITIVE_CANARY";},
    (raw:Record<string,unknown>)=>{raw.pairingOrderPreference=[[0,0,0],[0,0,0]];},
    (raw:Record<string,unknown>)=>{raw.pairingOrderPreference=Array.from({length:6},()=>[0,1,2]);},
    (raw:Record<string,unknown>)=>{(raw.pairingOrderPreference as unknown[][])[0]=[0,0,2];},
    (raw:Record<string,unknown>)=>{(raw.pairingOrderPreference as unknown[][])[0]=[0,1,3];},
    (raw:Record<string,unknown>)=>{(raw.pairingOrderPreference as unknown[][])[0]=[0,1,1.5];},
    (raw:Record<string,unknown>)=>{(raw.pairingOrderPreference as unknown[][])[0]=["0",1,2];},
    (raw:Record<string,unknown>)=>{(raw.pairingOrderPreference as unknown[][])[0]=[0,1];},
    (raw:Record<string,unknown>)=>{const cells=raw.headingRecipes as Record<string,unknown>[];cells[1]=structuredClone(cells[0]!);},
    (raw:Record<string,unknown>)=>{(raw.headingRecipes as Record<string,unknown>[])[0]!.character=0.5;},
    (raw:Record<string,unknown>)=>{(raw.headingRecipes as Record<string,unknown>[])[0]!.quiet=["cinzel","cinzel","cinzel"];},
    (raw:Record<string,unknown>)=>{(raw.headingRecipes as Record<string,unknown>[])[0]!.quiet=["SENSITIVE_CANARY","inter","lora"];},
    (raw:Record<string,unknown>)=>{(raw.bodyRecipes as Record<string,unknown>[])[20]!.fonts=["orbitron","inter","lora"];},
    (raw:Record<string,unknown>)=>{(raw.axisIntent as Record<string,unknown>).character=[];},
    (raw:Record<string,unknown>)=>{(raw.axisIntent as Record<string,string[]>).character![0]="<SENSITIVE_CANARY>";},
    (raw:Record<string,unknown>)=>{(raw.fontIntent as Record<string,unknown>).cinzel="";},
    (raw:Record<string,unknown>)=>{(raw.expressionMetrics as Record<string,unknown>[])[0]!.allowedPresets=[];},
    (raw:Record<string,unknown>)=>{(raw.relationshipMetrics as Record<string,unknown>[])[0]!.bodyLeading=NaN;},
  ]) {
    const raw=structuredClone(data.recipes) as Record<string,unknown>;change(raw);
    rejects(()=>validateBrandRecipes(raw,data.catalogue,data.presets));
    rejects(()=>expandBrandProfiles(data.legacyRaw,data.legacyIds,raw,data.catalogue,data.presets));
  }
  rejects(()=>validateBrandRegistry({schema:"kanbien.brand-profile-sources/v2",profiles:data.legacyIds,recipes:"../SENSITIVE_CANARY"}));
  const changed=structuredClone(data.profiles);
  changed[0]!.pairings[0]!.id="a".repeat(103);
  rejects(()=>validateBrandProfiles(changed,data.ids,data.catalogue,data.presets));
  changed[0]!.pairings[0]!.id="cinzel-with-source-sans-3";
  changed[0]!.pairings[0]!.recommended=false;
  rejects(()=>validateBrandProfiles(changed,data.ids,data.catalogue,data.presets));
});
test("neutral and all legacy selections retain closed provider boundaries without leaking auxiliary attributes",()=>{
  const data=inputs();
  for(const old of data.legacyRaw) {
    const profile=data.profiles.find(profile=>profile.id===old.id)!;
    for(const pairing of old.pairings as {id:string}[]) for(const preset of old.allowedPresets as string[]) {
      assert.ok(profile.pairings.some(pair=>pair.id===pairing.id));
      assert.ok(profile.allowedPresets.includes(preset));
      assert.ok(brandTypographyOptions.some(option=>option.profile===old.id&&option.pairing===pairing.id&&option.preset===preset));
    }
  }
  const profile=data.profiles.find(profile=>profile.id==="voice-2222")!;
  const selection={profile:profile.id,pairing:profile.defaultPairing,preset:profile.defaultPreset};
  const html=renderToStaticMarkup(<DesignProvider typography={selection as never} data-ds-brand-heading="SENSITIVE_CANARY"><Text>Sample</Text></DesignProvider>);
  assert.match(html,/data-ds-brand-profile="voice-2222"/);
  assert.doesNotMatch(html,/SENSITIVE_CANARY/);
  assert.doesNotMatch(renderToStaticMarkup(<DesignProvider data-ds-brand-profile="SENSITIVE_CANARY" />),/data-ds-brand/);
});

test("all original families remain available, later additions stay outside legacy recipes and banner capabilities are role-local",()=>{
  const data=inputs();const fonts=data.catalogue.filter(font=>font.delivery==="bundled");
  assert.equal(fonts.length,240);
  const added=new Set<string>(fontCurations.map(font=>font.id));
  assert.equal(added.size,40);
  const original=fonts.slice(0,80);
  assert.equal(original.length,80);
  const recommendations=new Set(data.profiles.flatMap(profile=>profile.pairings.filter(pair=>pair.recommended)
    .flatMap(pair=>[pair.banner,pair.heading,pair.body])));
  const history=JSON.parse(readFileSync(resolve(root,"../../docs/03.product/design/font-personality/history/pre-brand-role-retirement-2026-11-06.json"),"utf8"));
  const expected=new Set(history.baseline.profiles.flatMap((profile:any)=>profile.pairings.filter((pair:any)=>pair.recommended)
    .flatMap((pair:any)=>[pair.banner,pair.heading,pair.body])));
  assert.deepEqual([...recommendations].sort(),[...expected].sort());
  assert.ok([...recommendations].every(id=>original.some(font=>font.id===id)),"later additions do not silently rewrite the legacy engine");
  assert.equal(typographyCalibrations.find(c=>c.id==="historical")!.roles.banner.weight,700);
  const selected=data.profiles[0]!,pair=selected.pairings[0]!;
  const result=resolveBrandTypography(source(),data.profiles,data.presets,{profile:selected.id,pairing:pair.id,preset:selected.defaultPreset});
  assert.equal(result.variables["--ds-typography-banner-font-weight"],String(pair.bannerWeight));
  for(const field of ["brand","banner","brandWeight","bannerWeight"]) {
    const changed=structuredClone(data.profiles);
    (changed[0]!.pairings[0]! as unknown as Record<string,unknown>)[field]=field.endsWith("Weight")?999:"SENSITIVE_CANARY";
    rejects(()=>validateBrandProfiles(changed,data.ids,data.catalogue,data.presets));
  }
  for(const role of ["banner"]) rejects(()=>resolveBrandTypography({...source(),overrides:{
    ["typography."+role+".font-family"]:{$type:"fontFamily",$value:"system-mono"}
  }},data.profiles,data.presets,{profile:selected.id,pairing:pair.id,preset:selected.defaultPreset}),"brand.constraint");
});
