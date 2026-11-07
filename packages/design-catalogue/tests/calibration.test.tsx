import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, cpSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { DesignProvider, LayoutInputError, typographyCalibrations, typographyCalibrationIds, isTypographyCalibrationId, brandProfiles, fontPersonality, fontAssets, type TypographyCalibrationId, type DesignProviderProps } from "../index.js";
import { validateCalibrations } from "../01.tokens/schema/calibration.schema.js";
import { validateArtDirection } from "../01.tokens/schema/art-direction.schema.js";
import { validateFontCatalogue } from "../01.tokens/schema/font-catalogue.schema.js";
import { validateTypographyPresets } from "../01.tokens/schema/typography-presets.schema.js";
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import { typographyFields } from "../01.tokens/schema/typography.schema.js";
import { compileCalibrations } from "../02.resolvers/compileCalibrations.js";
import { generatedArtifacts, buildTokens } from "../02.resolvers/buildTokens.js";
import { withoutRetiredIdentity as project } from "./retired-identity-history.js";
const root=fileURLToPath(new URL("../",import.meta.url));
function read(path:string) { return JSON.parse(readFileSync(resolve(root,"01.tokens",path),"utf8")); }
const families=read("01.foundation/font-families.json");
const catalogue=validateFontCatalogue(read("01.foundation/font-catalogue.json"),families);
const presets=validateTypographyPresets(read("01.foundation/typography-presets.json"));
const brief=validateArtDirection(read("05.brand-profiles/art-direction/axes.json"),read("05.brand-profiles/art-direction/references.json"),brandProfiles);
const sources={families,foundation:read("01.foundation/typography.tokens.json"),semantic:read("02.semantic/typography.tokens.json"),overrides:{}};
const source=()=>read("05.brand-profiles/art-direction/calibration.json");
test("nineteen proposed calibrations cover exact anchors and preserve the legacy engine",()=>{
 const records=validateCalibrations(source(),brief,catalogue,presets,fontPersonality,fontAssets);
 assert.deepEqual(records.map(r=>r.id),brief.references.map(r=>r.id));
 assert.deepEqual(typographyCalibrationIds,records.flatMap(r=>[r.id,...r.alternatives.map(a=>r.id+"--"+a.id)]));
 assert.equal(typographyCalibrationIds.length,95);
 for(const record of typographyCalibrations) assert.equal(record.pairings.length,5);
 assert.equal(brandProfiles.length,625);
 for(const r of records) { assert.equal(r.status,"proposed"); assert.equal(isTypographyCalibrationId(r.id),true); }
 for(const v of [null,{},[],0,"SENSITIVE_CANARY"])assert.equal(isTypographyCalibrationId(v),false);
 assert.equal(typographyCalibrations.find(r=>r.id==="playful")!.roles.banner.font,"lilita-one");
 assert.equal(typographyCalibrations.find(r=>r.id==="historical")!.roles.banner.font,"unifrakturcook");
 assert.equal(typographyCalibrations.find(r=>r.id==="futuristic")!.roles.banner.font,"unbounded");
});
test("source rejects unsafe shapes, unavailable faces and inappropriate reading/interface requests",()=>{
 const mutations=[
 (r:any)=>{r.schema="SENSITIVE_CANARY"},(r:any)=>{r.briefRevision=1},(r:any)=>{r.status="approved"},
 (r:any)=>{r.calibrations.pop()},(r:any)=>{r.calibrations[1]=r.calibrations[0]},
 (r:any)=>{r.calibrations[0].id="SENSITIVE_CANARY"},(r:any)=>{r.calibrations[0].scale="raw-css"},
 (r:any)=>{r.calibrations[0].rationale="<SENSITIVE_CANARY>"},
 (r:any)=>{r.calibrations[0].roles.banner.font="SENSITIVE_CANARY"},
 (r:any)=>{r.calibrations[0].roles.banner.weight=999},
 (r:any)=>{r.calibrations[0].roles.banner.style="oblique"},
 (r:any)=>{r.calibrations[0].roles.reading.font="modak"},
 (r:any)=>{r.calibrations[0].roles.interface.font="lora"},
 (r:any)=>{r.calibrations[0].roles.interface.weight=700},
 (r:any)=>{r.calibrations[0].roles.reading.style="italic"},
 (r:any)=>{r.calibrations[0].roles.reading.leading=1.2},
 (r:any)=>{r.calibrations[0].roles.interface.tracking="0.1em"},
 (r:any)=>{r.calibrations[0].roles.banner.tracking="url(SENSITIVE_CANARY)"},
 (r:any)=>{r.calibrations.find((c:any)=>c.id==="romantic").roles.banner.tracking="0.02em"},
 (r:any)=>{delete r.calibrations[0].roles.interface},
 (r:any)=>{r.calibrations[0].extra="SENSITIVE_CANARY"},
 (r:any)=>{r.schema="kanbien.typography-calibration/v1"},
 (r:any)=>{r.calibrations[0].alternatives.length=1},
 (r:any)=>{r.calibrations[0].alternatives=Array(8).fill(r.calibrations[0].alternatives[0])},
 (r:any)=>{r.calibrations[0].alternatives[1].id=r.calibrations[0].alternatives[0].id},
 (r:any)=>{r.calibrations[0].alternatives[0].roles.reading.font="kablammo"},
 (r:any)=>{r.calibrations[0].alternatives[0].roles.banner.weight=999},
 (r:any)=>{r.calibrations[0].alternatives[0].rationale="<SENSITIVE_CANARY>"},
 (r:any)=>{r.calibrations[0].alternatives[0].extra="SENSITIVE_CANARY"},
 ];
 for(const [i,mutate] of mutations.entries()){const raw=source();mutate(raw);assert.throws(()=>validateCalibrations(raw,brief,catalogue,presets,fontPersonality,fontAssets),e=>e instanceof DesignConfigurationError&&!e.message.includes("SENSITIVE_CANARY"),"mutation "+i);}
 for(const raw of [undefined,null,[],"SENSITIVE_CANARY",JSON.parse('{"__proto__":"SENSITIVE_CANARY"}')])
 assert.throws(()=>validateCalibrations(raw,brief,catalogue,presets,fontPersonality,fontAssets),DesignConfigurationError);
});
test("all old 39 selections retain exact source, resolved metrics and CSS; v2 cannot silently migrate",()=>{
 const prior=JSON.parse(readFileSync(resolve(root,"../../docs/03.product/design/font-personality/history/pre-nine-axis-brief-2026-11-06.json"),"utf8")).calibration;
 assert.deepEqual(source().calibrations.slice(0,13).map((r:any)=>({...r,alternatives:r.alternatives.slice(0,2)})),project(prior.calibrations));
 const previous=compileCalibrations(project(prior.calibrations),sources,presets,catalogue);
 const current=compileCalibrations(validateCalibrations(source(),brief,catalogue,presets,fontPersonality,fontAssets),sources,presets,catalogue);
 for(const old of previous.compiled)assert.deepEqual(current.compiled.find(item=>item.record.id===old.record.id),old);
 assert.throws(()=>validateCalibrations(prior,brief,catalogue,presets,fontPersonality,fontAssets),e=>e instanceof DesignConfigurationError&&e.code==="calibration.shape");
 for (const name of ["romantic","romantic--alternate","romantic--contrast"]) {
  const original=source(), record=original.calibrations.find((r:any)=>r.id==="romantic");
  const face=name==="romantic"?record.roles.banner:record.alternatives[name.endsWith("alternate")?0:1].roles.banner;
  face.tracking="0.02em";
  assert.throws(()=>validateCalibrations(original,brief,catalogue,presets,fontPersonality,fontAssets),e=>e instanceof DesignConfigurationError&&e.code==="calibration.capability");
 }
});
test("compiler emits complete deterministic scopes with exact source metrics and real capabilities",()=>{
 const records=validateCalibrations(source(),brief,catalogue,presets,fontPersonality,fontAssets);
 const result=compileCalibrations(records,sources,presets,catalogue);
 assert.deepEqual(result,compileCalibrations(records,sources,presets,catalogue));
 assert.equal((result.css.match(/data-ds-calibration=/g)||[]).length,95);
 for(const {record,variables} of result.compiled) {
  assert.deepEqual(Object.keys(variables).sort(),Object.keys(typographyFields).map(k=>"--ds-"+k.replaceAll(".","-")).sort());
  assert.equal(variables["--ds-typography-banner-font-weight"],String(record.roles.banner.weight));
  assert.equal(variables["--ds-typography-helper-font-style"],"normal");
  assert.equal(variables["--ds-typography-paragraph-line-height"],String(record.roles.reading.leading));
 }
 const artifacts=generatedArtifacts();assert.equal(Object.keys(artifacts).length, 15);
 assert.equal(artifacts["typography-calibrations.css"],result.css);
 for(const name of ["typography-calibrations.ts","typography-calibrations.css"])
 assert.equal(artifacts[name],readFileSync(resolve(root,"01.tokens/generated",name),"utf8"));
});
test("provider validates explicit calibration selection, rejects conflicts and controls the scope attribute",()=>{
 const html=renderToStaticMarkup(<DesignProvider calibration="playful" {...{"data-ds-calibration":"SENSITIVE_CANARY"}}>Sample</DesignProvider>);
 assert.match(html,/data-ds-calibration="playful"/);assert.doesNotMatch(html,/SENSITIVE_CANARY|data-ds-typography=/);
 assert.doesNotMatch(renderToStaticMarkup(<DesignProvider {...{"data-ds-calibration":"SENSITIVE_CANARY"}}/>),/data-ds-calibration=/);
 for(const calibration of [null,{},[],false,"SENSITIVE_CANARY"])assert.throws(
 ()=>renderToStaticMarkup(<DesignProvider {...({calibration} as unknown as DesignProviderProps)}/>),
 e=>e instanceof LayoutInputError&&e.code==="typography.calibration"&&!e.message.includes("SENSITIVE_CANARY"));
 assert.throws(()=>renderToStaticMarkup(<DesignProvider {...({calibration:"playful",typography:{profile:"voice-2222",pairing:"x",preset:"balanced"}} as unknown as DesignProviderProps)}/>),
 e=>e instanceof LayoutInputError&&e.code==="typography.calibration");
});
test("invalid, malformed and missing calibration sources fail before any output changes",()=>{
 const temp=mkdtempSync(resolve(tmpdir(),"calibration-source-"));
 try{
 cpSync(resolve(root,"01.tokens"),resolve(temp,"01.tokens"),{recursive:true});
 const before=generatedArtifacts(temp);const file=resolve(temp,"01.tokens/05.brand-profiles/art-direction/calibration.json");
 const raw=source();raw.calibrations[0].roles.banner.weight=999;writeFileSync(file,JSON.stringify(raw));
 assert.throws(()=>buildTokens("write",temp),DesignConfigurationError);
 for(const [name,text] of Object.entries(before))assert.equal(readFileSync(resolve(temp,"01.tokens/generated",name),"utf8"),text);
 writeFileSync(file,"{SENSITIVE_CANARY");assert.throws(()=>buildTokens("write",temp),e=>e instanceof DesignConfigurationError&&e.code==="source.parse-failed");
 rmSync(file);assert.throws(()=>buildTokens("write",temp),e=>e instanceof DesignConfigurationError&&e.code==="source.read-failed");
 for(const [name,text] of Object.entries(before))assert.equal(readFileSync(resolve(temp,"01.tokens/generated",name),"utf8"),text);
 }finally{rmSync(temp,{recursive:true});}
});
const valid=<DesignProvider calibration="historical"/>;
const typed:TypographyCalibrationId="playful";
// @ts-expect-error Unknown IDs cannot become runtime font recipes.
const unknown:TypographyCalibrationId="anything";
// @ts-expect-error Calibration and legacy tuple selection are mutually exclusive.
const mixed=<DesignProvider calibration="playful" typography={{profile:"voice-2222",pairing:"anything",preset:"balanced"}}/>;
// @ts-expect-error Arbitrary inline styles are not a provider configuration API.
const style=<DesignProvider calibration="playful" style={{fontFamily:"anything"}}/>;
void [valid,typed,unknown,mixed,style];
