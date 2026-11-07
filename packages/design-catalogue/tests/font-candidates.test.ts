import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {fontPersonality,fontAssets,personalityEndpoints,selectFontCandidates,typographyCalibrations} from "../index.js";
import {supportsAssessedRole} from "../font-eligibility.js";
import {validateCalibrations} from "../01.tokens/schema/calibration.schema.js";
import {validateArtDirection} from "../01.tokens/schema/art-direction.schema.js";
import {validateFontCatalogue} from "../01.tokens/schema/font-catalogue.schema.js";
import {validateTypographyPresets} from "../01.tokens/schema/typography-presets.schema.js";
import {compileCalibrations} from "../02.resolvers/compileCalibrations.js";
import {brandProfiles} from "../index.js";
import {withoutRetiredIdentity as project} from "./retired-identity-history.js";

test("all endpoints/roles use exact supported instances and stable independent authored fit",()=>{
 for(const endpoint of personalityEndpoints)for(const role of ["banner","heading","reading","interface"] as const){
  const result=selectFontCandidates(fontPersonality,fontAssets,{endpoint,role});assert.equal(result.ok,true);if(!result.ok)continue;
  assert.equal(result.considered,240);
  const expected=fontPersonality.fonts.filter(f=>supportsAssessedRole(f.assessment,fontAssets.find(a=>a.id===f.id),role)&&f.assessment!.matches[endpoint].score!==null&&f.assessment!.matches[endpoint].score!>=75)
   .sort((a,b)=>b.assessment!.matches[endpoint].score!-a.assessment!.matches[endpoint].score!||(a.id<b.id?-1:1));
  assert.deepEqual(result.candidates.map(f=>f.id),expected.map(f=>f.id));
  for(const candidate of result.candidates){assert.equal(candidate.otherMatches.length,17);assert.equal(candidate.roleStatus,"supported");assert.ok(!candidate.otherMatches.some(m=>m.endpoint===endpoint));}
 }
});
test("conditional display is opt-in and cannot admit restricted functional roles",()=>{
 const strict=selectFontCandidates(fontPersonality,fontAssets,{endpoint:"romantic",role:"banner"});
 const display=selectFontCandidates(fontPersonality,fontAssets,{endpoint:"romantic",role:"banner",includeRestrictedDisplay:true});
 assert.ok(strict.ok&&display.ok);if(!strict.ok||!display.ok)return;
 assert.ok(!strict.candidates.some(f=>f.id==="alex-brush"));
 assert.equal(display.candidates.find(f=>f.id==="alex-brush")?.roleStatus,"restricted");
 assert.equal(selectFontCandidates(fontPersonality,fontAssets,{endpoint:"romantic",role:"reading",includeRestrictedDisplay:true}).ok,false);
});
test("invalid queries use a fixed safe result without input echoes",()=>{
 for(const request of [undefined,null,[],false,"SENSITIVE_CANARY",{}, {endpoint:"SENSITIVE_CANARY",role:"banner"},{endpoint:"urban",role:"SENSITIVE_CANARY"},
  {endpoint:"urban",role:"banner",minimumFit:null},{endpoint:"urban",role:"banner",minimumFit:83},{endpoint:"urban",role:"banner",extra:"SENSITIVE_CANARY"},
  {endpoint:"urban",role:"banner",includeRestrictedDisplay:"true"},Object.create({endpoint:"urban",role:"banner"})])
  assert.deepEqual(selectFontCandidates(fontPersonality,fontAssets,request),{ok:false,error:{code:"candidates.query"}});
});
test("stale, missing, unknown, draft, rejected, null-fit and mismatched assets never become recommendations",()=>{
 for(const mutate of [
  (c:any)=>{c.fonts[0].assessment=null},(c:any)=>{c.fonts[0].assessment.state="stale"},(c:any)=>{c.fonts[0].assessment.state="draft"},
  (c:any)=>{c.fonts[0].assessment.state="rejected"},(c:any)=>{c.fonts[0].assessment.review=null},(c:any)=>{c.fonts[0].assessment.roles.banner.status="unknown"},
  (c:any)=>{c.fonts[0].assessment.evaluatedRoles=[]},(c:any)=>{c.fonts[0].assessment.matches.urban.score=null},
  (c:any)=>{c.fonts[0].assessment.instance.sha256="0".repeat(64)},(c:any)=>{c.fonts[0].assessment.instance.version="0.0.0"},
  (c:any)=>{c.fonts[0].assessment.instance.weight=999},(c:any)=>{c.fonts[0].assessment.instance.style="italic"},
 ]){
  const c=structuredClone(fontPersonality);mutate(c);
  const result=selectFontCandidates(c,fontAssets,{endpoint:"urban",role:"banner",minimumFit:0});assert.ok(result.ok);
  if(result.ok)assert.ok(!result.candidates.some(f=>f.id===c.fonts[0]!.id));
 }
 const empty=selectFontCandidates(fontPersonality,[],{endpoint:"urban",role:"banner",minimumFit:0});assert.ok(empty.ok);if(empty.ok)assert.deepEqual(empty.candidates,[]);
});
test("confidence is not a ranking multiplier, opposite signals and nulls remain independent",()=>{
 const c:any=structuredClone(fontPersonality);c.fonts=c.fonts.slice(0,2);
 for(const [i,f]of c.fonts.entries()){f.assessment.matches.urban.score=i?75:100;f.assessment.matches.urban.confidence=i?"high":"low";f.assessment.matches.rural.score=100;}
 const before=JSON.stringify(c), result=selectFontCandidates(c,fontAssets,{endpoint:"urban",role:"banner",minimumFit:0});assert.ok(result.ok);
 if(result.ok){assert.deepEqual(result.candidates.map(f=>f.id),c.fonts.map((f:any)=>f.id));assert.equal(result.candidates[0]!.otherMatches.find(m=>m.endpoint==="rural")!.match.score,100);}
 assert.equal(JSON.stringify(c),before);
});
const read=(file:string)=>JSON.parse(readFileSync(new URL("../01.tokens/"+file,import.meta.url),"utf8"));
test("all prior 57 source selections and resolved metrics survive; v3 cannot silently widen",()=>{
 const old=JSON.parse(readFileSync(new URL("../../../docs/03.product/design/font-personality/history/pre-candidate-pairings-2026-11-06.json",import.meta.url),"utf8"));
 const current=read("05.brand-profiles/art-direction/calibration.json");
 assert.deepEqual(current.calibrations.map((c:any)=>({...c,alternatives:c.alternatives.slice(0,2)})),project(old.calibrations));
 const families=read("01.foundation/font-families.json"),catalogue=validateFontCatalogue(read("01.foundation/font-catalogue.json"),families),presets=validateTypographyPresets(read("01.foundation/typography-presets.json"));
 const brief=validateArtDirection(read("05.brand-profiles/art-direction/axes.json"),read("05.brand-profiles/art-direction/references.json"),brandProfiles);
 const sources={families,foundation:read("01.foundation/typography.tokens.json"),semantic:read("02.semantic/typography.tokens.json"),overrides:{}};
 const before=compileCalibrations(project(old.calibrations),sources,presets,catalogue),after=compileCalibrations(current.calibrations,sources,presets,catalogue);
 for(const item of before.compiled)assert.deepEqual(after.compiled.find(next=>next.record.id===item.record.id),item);
 assert.throws(()=>validateCalibrations(old,brief,catalogue,presets,fontPersonality,fontAssets));
 const inspect=(raw:any,collection=fontPersonality)=>validateCalibrations(raw,brief,catalogue,presets,collection,fontAssets);
 assert.doesNotThrow(()=>inspect(current));
 for(const mutate of [
  (r:any)=>{r.calibrations[0].alternatives[2].roles.reading.font="modak"},
  (r:any)=>{r.calibrations.find((c:any)=>c.id==="rational").alternatives[3].roles.reading.weight=600},
  (r:any)=>{delete r.calibrations.flatMap((c:any)=>c.alternatives.slice(2)).find((c:any)=>c.roles.banner.font==="butcherman").roles.banner.usage},
  (r:any)=>{r.calibrations[0].alternatives[2].roles.interface.usage="short-large-display"},
 ]){const raw=structuredClone(current);mutate(raw);assert.throws(()=>inspect(raw));}
 const stale:any=structuredClone(fontPersonality);stale.fonts.find((f:any)=>f.id==="newsreader").assessment.state="stale";assert.throws(()=>inspect(current,stale));
 const newChoices=typographyCalibrations.map(c=>c.pairings.slice(3)).flat();assert.equal(newChoices.length,38);
 const used=new Set(typographyCalibrations.flatMap(c=>c.pairings.flatMap(p=>Object.values(p.roles).map(f=>f.font))));assert.ok(used.size>120);
});
