import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {renderToStaticMarkup} from "react-dom/server";
import {Text,Heading,DesignProvider,typographyRoles,fontPersonality,fontAssets,typographyCalibrations,
  selectFontCandidates,LayoutInputError} from "../index.js";
import {validateFontPersonality} from "../01.tokens/schema/font-personality.schema.js";
import {validateArtDirection} from "../01.tokens/schema/art-direction.schema.js";
import {validateTypographyPresets} from "../01.tokens/schema/typography-presets.schema.js";
import {validateFontCuration} from "../01.tokens/schema/font-curation.schema.js";
import {validateCalibrations} from "../01.tokens/schema/calibration.schema.js";
import {validateRegistry} from "../01.tokens/schema/design-registry.schema.js";
import {validateBrandRecipes} from "../01.tokens/schema/brand-recipes.schema.js";
import {validateBrandProfiles} from "../01.tokens/schema/brand-profiles.schema.js";
import {validateFontCatalogue} from "../01.tokens/schema/font-catalogue.schema.js";
import {DesignConfigurationError} from "../01.tokens/schema/tokens.schema.js";
import {resolveTypography} from "../02.resolvers/resolveTypography.js";
import {withoutRetiredIdentity as project} from "./retired-identity-history.js";
const archiveText=readFileSync(new URL("../../../docs/03.product/design/font-personality/history/pre-brand-role-retirement-2026-11-06.json",import.meta.url),"utf8");
const history=JSON.parse(archiveText),base="packages/design-system/01.tokens/";
const read=(path:string)=>JSON.parse(readFileSync(new URL("../01.tokens/"+path,import.meta.url),"utf8"));
const old=(path:string)=>JSON.parse(history.sources[base+path]);
const docs=read("generated/token-docs.json"),families=read("01.foundation/font-families.json");
const catalogue=validateFontCatalogue(read("01.foundation/font-catalogue.json"),families);
const presets=validateTypographyPresets(read("01.foundation/typography-presets.json"));
const brief=validateArtDirection(read("05.brand-profiles/art-direction/axes.json"),read("05.brand-profiles/art-direction/references.json"),docs.brandProfiles);
const basis=createHash("sha256").update(JSON.stringify({brief,context:fontPersonality.context,specimen:fontPersonality.specimen})).digest("hex");
const rejects=(fn:()=>unknown)=>assert.throws(fn,e=>e instanceof DesignConfigurationError&&!e.message.includes("SENSITIVE_CANARY"));

test("retirement archive is exact, content-bound and retains every removed identity decision",()=>{
  assert.equal(createHash("sha256").update(archiveText).digest("hex"),"aaf6ac0b05006870e48d7e4bb2a5f9078826405097028aee80fa3b51c384b9c0");
  for(const [path,text]of Object.entries(history.sources))assert.equal(createHash("sha256").update(text as string).digest("hex"),history.sourceHashes[path]);
  assert.equal(old("01.foundation/font-personality.json").fonts.filter((f:any)=>f.assessment.roles.brand).length,240);
  assert.equal(history.baseline.calibrations.flatMap((r:any)=>r.pairings).filter((r:any)=>r.roles.brand).length,95);
});
test("all 4320 matches, 960 surviving role decisions and asset/capture/review identities survive scope projection",()=>{
  const prior=old("01.foundation/font-personality.json");
  assert.equal(fontPersonality.fonts.length,240);assert.equal(typographyRoles.length,15);
  assert.ok(!(typographyRoles as readonly string[]).includes("brand"));
  assert.deepEqual(fontPersonality.context,prior.context);assert.deepEqual(fontPersonality.specimen,project(prior.specimen));
  assert.deepEqual(brief.axes,old("05.brand-profiles/art-direction/axes.json").axes);
  assert.deepEqual(brief.references,old("05.brand-profiles/art-direction/references.json").references);
  for(const font of fontPersonality.fonts){
    const previous=project(prior.fonts.find((f:any)=>f.id===font.id).assessment);
    assert.equal(Object.keys(font.assessment!.roles).length,4);
    const {basisSha256,...actual}=font.assessment!;delete previous.basisSha256;
    assert.deepEqual(actual,previous,font.id);assert.equal(basisSha256,basis);
    assert.equal(fontAssets.find(asset=>asset.id===font.id)!.version,font.assessment!.instance.version);
  }
});
test("all 95 treatments, 625 profiles, selection IDs and every surviving compiled setting are preserved",()=>{
  assert.deepEqual(typographyCalibrations,project(history.baseline.calibrations));
  const priorProfiles=project(history.baseline.profiles).map((p:any)=>({...p,schema:"kanbien.brand-profile/v4"}));
  assert.deepEqual(docs.brandProfiles,priorProfiles);
  assert.deepEqual(docs.brandVariants,project(history.baseline.variants));
  assert.deepEqual(docs.brandRules,project(history.baseline.rules));
  assert.deepEqual(docs.designs,project(history.baseline.designs));
  assert.deepEqual(read("generated/token-docs.json").typographyVersion,4);
  for(const file of ["tokens.css","typography-calibrations.css"])
    assert.doesNotMatch(readFileSync(new URL("../01.tokens/generated/"+file,import.meta.url),"utf8"),/--ds-typography-brand-|data-ds-brand-identity/);
});
test("old envelopes and identity fields are rejected rather than aliased to Banner",()=>{
  rejects(()=>validateFontPersonality(old("01.foundation/font-personality.json"),fontAssets,basis));
  rejects(()=>validateArtDirection(old("05.brand-profiles/art-direction/axes.json"),old("05.brand-profiles/art-direction/references.json"),docs.brandProfiles));
  rejects(()=>validateCalibrations(old("05.brand-profiles/art-direction/calibration.json"),brief,catalogue,presets,fontPersonality,fontAssets));
  rejects(()=>validateTypographyPresets(old("01.foundation/typography-presets.json")));
  rejects(()=>validateFontCuration(old("01.foundation/font-curation.json"),catalogue));
  rejects(()=>validateBrandRecipes(old("05.brand-profiles/spectrum-recipes.json"),catalogue,presets));
  rejects(()=>validateRegistry(old("04.designs/registry.json")));
  const collection=structuredClone(fontPersonality) as any;collection.fonts[0].assessment.roles.brand={status:"supported",reason:"SENSITIVE_CANARY"};
  rejects(()=>validateFontPersonality(collection,fontAssets,basis));
  const c=read("05.brand-profiles/art-direction/calibration.json");c.calibrations[0].roles.brand=c.calibrations[0].roles.banner;
  rejects(()=>validateCalibrations(c,brief,catalogue,presets,fontPersonality,fontAssets));
  const profiles=structuredClone(docs.brandProfiles);profiles[0].pairings[0].brand="inter";
  rejects(()=>validateBrandProfiles(profiles,profiles.map((p:any)=>p.id),catalogue,presets));
  rejects(()=>resolveTypography({families,foundation:read("01.foundation/typography.tokens.json"),semantic:read("02.semantic/typography.tokens.json"),
    overrides:{"typography.brand.font-family":{$type:"fontFamily",$value:"inter"}}}));
});
test("public runtime rejects retired variants/queries and never emits a supplied identity scope",()=>{
  assert.deepEqual(selectFontCandidates(fontPersonality,fontAssets,{endpoint:"playful",role:"brand"}),{ok:false,error:{code:"candidates.query"}});
  assert.throws(()=>renderToStaticMarkup(<Text {...({variant:"brand"} as any)}>Identity</Text>),e=>e instanceof LayoutInputError&&e.code==="typography.variant");
  assert.throws(()=>renderToStaticMarkup(<Heading level={1} {...({variant:"brand"} as any)}>Identity</Heading>),LayoutInputError);
  assert.doesNotMatch(renderToStaticMarkup(<DesignProvider calibration="playful" data-ds-brand-identity="SENSITIVE_CANARY"/>),/data-ds-brand-identity|SENSITIVE_CANARY/);
});
