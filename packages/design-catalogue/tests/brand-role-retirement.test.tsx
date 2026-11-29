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
import {generatedTokenDocumentation} from "../02.resolvers/buildTokens.js";
const read=(path:string)=>JSON.parse(readFileSync(new URL("../01.tokens/"+path,import.meta.url),"utf8"));
const old=(path:string,schema:string)=>({...read(path),schema});
const docs=generatedTokenDocumentation(),families=read("01.foundation/font-families.json");
const catalogue=validateFontCatalogue(read("01.foundation/font-catalogue.json"),families);
const presets=validateTypographyPresets(read("01.foundation/typography-presets.json"));
const brief=validateArtDirection(read("05.brand-profiles/art-direction/axes.json"),read("05.brand-profiles/art-direction/references.json"),docs.brandProfiles);
const basis=createHash("sha256").update(JSON.stringify({brief,context:fontPersonality.context,specimen:fontPersonality.specimen})).digest("hex");
const rejects=(fn:()=>unknown)=>assert.throws(fn,e=>e instanceof DesignConfigurationError&&!e.message.includes("SENSITIVE_CANARY"));

test("all 4320 current matches and 960 screen-role decisions bind the current basis and assets",()=>{
  assert.equal(fontPersonality.fonts.length,240);assert.equal(typographyRoles.length,15);
  assert.ok(!(typographyRoles as readonly string[]).includes("brand"));
  for(const font of fontPersonality.fonts){
    assert.equal(Object.keys(font.assessment!.roles).length,4);
    assert.equal(Object.keys(font.assessment!.matches).length,18);
    assert.equal(font.assessment!.basisSha256,basis);
    assert.equal(fontAssets.find(asset=>asset.id===font.id)!.version,font.assessment!.instance.version);
  }
});
test("95 current treatments and 625 profiles omit retired identity CSS",()=>{
  assert.equal(typographyCalibrations.reduce((count,record)=>count+record.pairings.length,0),95);
  assert.equal(docs.brandProfiles.length,625);
  assert.deepEqual(docs.typographyVersion,4);
  for(const file of ["tokens.css","typography-calibrations.css"])
    assert.doesNotMatch(readFileSync(new URL("../01.tokens/generated/"+file,import.meta.url),"utf8"),/--ds-typography-brand-|data-ds-brand-identity/);
});
test("old envelopes and identity fields are rejected rather than aliased to Banner",()=>{
  rejects(()=>validateFontPersonality(old("01.foundation/font-personality.json","kanbien.font-personality/v2"),fontAssets,basis));
  rejects(()=>validateArtDirection(old("05.brand-profiles/art-direction/axes.json","kanbien.art-direction-axes/v3"),old("05.brand-profiles/art-direction/references.json","kanbien.art-direction-references/v3"),docs.brandProfiles));
  rejects(()=>validateCalibrations(old("05.brand-profiles/art-direction/calibration.json","kanbien.typography-calibration/v4"),brief,catalogue,presets,fontPersonality,fontAssets));
  rejects(()=>validateTypographyPresets(old("01.foundation/typography-presets.json","kanbien.typography-presets/v2")));
  rejects(()=>validateFontCuration(old("01.foundation/font-curation.json","kanbien.font-curation/v1"),catalogue));
  rejects(()=>validateBrandRecipes(old("05.brand-profiles/spectrum-recipes.json","kanbien.brand-recipes/v3"),catalogue,presets));
  const registry=read("04.designs/registry.json");registry.designs[0].subsets.typography.version=3;
  rejects(()=>validateRegistry(registry));
  const collection=structuredClone(fontPersonality) as any;collection.fonts[0].assessment.roles.brand={status:"supported",reason:"SENSITIVE_CANARY"};
  rejects(()=>validateFontPersonality(collection,fontAssets,basis));
  const c=read("05.brand-profiles/art-direction/calibration.json");c.calibrations[0].roles.brand=c.calibrations[0].roles.banner;
  rejects(()=>validateCalibrations(c,brief,catalogue,presets,fontPersonality,fontAssets));
  const profiles=structuredClone(docs.brandProfiles) as any;profiles[0].pairings[0].brand="inter";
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
