import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { fontAssets, fontCurations, typographyCalibrations, typographyCalibrationIds, DesignProvider, LayoutInputError } from "../index.js";
import { renderToStaticMarkup } from "react-dom/server";
import { validateFontCatalogue } from "../01.tokens/schema/font-catalogue.schema.js";
import { validateFontFamilies } from "../01.tokens/schema/font-families.schema.js";
import { validateFontCuration } from "../01.tokens/schema/font-curation.schema.js";
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
const root=fileURLToPath(new URL("../01.tokens/",import.meta.url));
const read=(p:string)=>JSON.parse(readFileSync(root+p,"utf8"));
const families=read("01.foundation/font-families.json");
const catalogue=validateFontCatalogue(read("01.foundation/font-catalogue.json"),families);
const source=()=>read("01.foundation/font-curation.json");
test("240 pinned families have 294 real faces and retain forty earlier curation entries",()=>{
 assert.equal(catalogue.length,243);assert.equal(fontAssets.length,240);
 assert.equal(fontAssets.reduce((count,font)=>count+font.faces.length,0),294);
 assert.equal(validateFontFamilies(families).profiles.length,250);
 assert.equal(fontCurations.length,40);
 assert.deepEqual(validateFontCuration(source(),catalogue),fontCurations);
 for(const entry of fontCurations) {
  assert.ok(entry.description.length>30);assert.ok(entry.limitations.length>30);
  assert.ok(fontAssets.some(f=>f.id===entry.id));assert.ok(entry.companions.every(id=>fontAssets.some(f=>f.id===id)));
 }
 const excess=structuredClone(families);
 while(excess.profiles.length<=256)excess.profiles.push({...excess.profiles[0],id:"bounded-"+excess.profiles.length});
 assert.throws(()=>validateFontFamilies(excess),DesignConfigurationError);
});
test("catalogue and curation capacities remain bounded independently of duplicate checks",()=>{
 const raw=read("01.foundation/font-catalogue.json");
 raw.fonts=Array.from({length:257},()=>raw.fonts[0]);
 assert.throws(()=>validateFontCatalogue(raw,families),e=>e instanceof DesignConfigurationError&&e.code==="catalogue.shape");
 const curation=source();curation.fonts=Array.from({length:257},()=>curation.fonts[0]);
 assert.throws(()=>validateFontCuration(curation,catalogue),DesignConfigurationError);
});
test("curation rejects unsafe prose, unknown roles/companions/sources and duplicate families without payload echo",()=>{
 const mutations=[
 (r:any)=>{r.fonts[0].description="<SENSITIVE_CANARY>"},
 (r:any)=>{r.fonts[0].roles=["SENSITIVE_CANARY"]},
 (r:any)=>{r.fonts[0].companions=["SENSITIVE_CANARY"]},
 (r:any)=>{r.fonts[0].source="https://untrusted.example/SENSITIVE_CANARY"},
 (r:any)=>{r.fonts[1]=r.fonts[0]},
 (r:any)=>{delete r.fonts[0].features},
 (r:any)=>{r.fonts[0].extra="SENSITIVE_CANARY"},
 ];
 for(const mutate of mutations){const raw=source();mutate(raw);assert.throws(()=>validateFontCuration(raw,catalogue),e=>e instanceof DesignConfigurationError&&!e.message.includes("SENSITIVE_CANARY"));}
});
test("all 95 closed provider selections render and original IDs remain the first pairing",()=>{
 assert.equal(typographyCalibrations.length,19);assert.equal(typographyCalibrationIds.length,95);
 for(const anchor of typographyCalibrations) {
  assert.equal(anchor.pairings.length,5);assert.equal(anchor.pairings[0].id,anchor.id);
  assert.deepEqual(anchor.pairings[0].roles,anchor.roles);
  for(const choice of anchor.pairings)assert.match(renderToStaticMarkup(<DesignProvider calibration={choice.id}/>),new RegExp('data-ds-calibration="'+choice.id+'"'));
 }
 assert.throws(()=>renderToStaticMarkup(<DesignProvider {...({calibration:"playful--missing"} as any)}/>),e=>e instanceof LayoutInputError&&e.code==="typography.calibration");
});
