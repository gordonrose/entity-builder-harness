import test from "node:test";import assert from "node:assert/strict";import {readFileSync,mkdtempSync,mkdirSync,writeFileSync,rmSync} from "node:fs";import {tmpdir} from "node:os";import {join} from "node:path";
import {regionTemplateSource,buildRegionTemplates} from "../02.resolvers/buildRegionTemplates.js";
import {validateRegionTemplates,selectRegionTemplate} from "../01.tokens/schema/region-templates.schema.js";
import {productDesignArtifacts} from "../02.resolvers/productDesigns.js";
import {DesignConfigurationError} from "@kanbien/design-system/compiler";
const templates=regionTemplateSource();
test("seven generated recipes cover all six policies with fresh deterministic literal output",()=>{
 assert.equal(templates.length,7);assert.equal(new Set(templates.map(t=>t.policy.mode)).size,6);assert.equal(buildRegionTemplates("check").changed,false);assert.deepEqual(templates,regionTemplateSource());assert.doesNotMatch(JSON.stringify(templates),/\{region\./);
});
test("template/selection versions, IDs and parameter allowlists reject unsafe or behavioural overrides",()=>{
 const good={template:"hero-half-screen",version:1,overrides:{percent:60,padding:"1rem"}};assert.equal((selectRegionTemplate(templates,good).policy as any).percent,60);
 for(const p of[{...good,template:"missing"},{...good,version:2},{...good,overrides:{mode:"fixed"}},{...good,overrides:{viewport:"dynamic"}},{...good,overrides:{floor:"{region.height.nav}"}},{...good,overrides:{floor:"80rem"}},{...good,overrides:{percent:Infinity}},{...good,extra:true}])assert.throws(()=>selectRegionTemplate(templates,p),DesignConfigurationError);
 const raw=JSON.parse(readFileSync(new URL("../01.tokens/07.layout/region-templates.json",import.meta.url),"utf8")),tokens=JSON.parse(readFileSync(new URL("../01.tokens/02.semantic/region-sizing.tokens.json",import.meta.url),"utf8"));
 for(const mutate of[(v:any)=>{v.templates.push(v.templates[0])},(v:any)=>{v.templates[0].parameters=["mode"]},(v:any)=>{v.templates[0].version=2},(v:any)=>{v.templates[0].policy.size="{region.missing}"}]){const bad=structuredClone(raw);mutate(bad);assert.throws(()=>validateRegionTemplates(bad,tokens),DesignConfigurationError);}
});
test("product v5 emits selected regions only, while v4 retains old registry and identical CSS/fonts/colours",()=>{
 const root=mkdtempSync(join(tmpdir(),"product-regions-"));try{
  mkdirSync(join(root,"designs"));const registry=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/registry.json",import.meta.url),"utf8")),good=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/designs/kanbien-default.json",import.meta.url),"utf8"));
  writeFileSync(join(root,"registry.json"),JSON.stringify({...registry,designs:[registry.designs[0]]}));const file=join(root,"designs/kanbien-default.json");writeFileSync(file,JSON.stringify(good));const current=productDesignArtifacts(root);
  assert.match(current["registry.ts"],/runtime-design-registry\/v2/);assert.match(current["registry.ts"],/viewport-minimum/);assert.doesNotMatch(current["registry.ts"],/navigation-compact|overlay-contained|description|parameters/);
  const {regions,...legacy}=good;writeFileSync(file,JSON.stringify({...legacy,schema:"kanbien.product-design/v4"}));const old=productDesignArtifacts(root);assert.match(old["registry.ts"],/runtime-design-registry\/v1/);
  for(const key of["tokens.css","fonts.css","font-licenses.txt","colours.ts"]as const)assert.equal(current[key],old[key]);
  for(const regions of[{}, {hero:{template:"hero-half-screen",version:2,overrides:{}}},{hero:{template:"hero-half-screen",version:1,overrides:{mode:"fixed"}}},{"bad/role":good.regions.hero}]){writeFileSync(file,JSON.stringify({...good,regions}));assert.throws(()=>productDesignArtifacts(root),DesignConfigurationError);}
 }finally{rmSync(root,{recursive:true,force:true});}
});
