import test from "node:test";import assert from "node:assert/strict";import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync,existsSync} from "node:fs";import {tmpdir} from "node:os";import {join} from "node:path";
import {layoutProfileSource,buildLayoutProfiles} from "../02.resolvers/buildLayoutProfiles.js";
import {validateLayoutProfiles,selectLayoutTreatment} from "../layouts/profile.js";
import {productDesignArtifacts,buildProductDesigns} from "../02.resolvers/productDesigns.js";
import {typographyCalibrations} from "../01.tokens/generated/typography-calibrations.js";
import {LayoutInputError} from "@kanbien/design-system/page-layout";import {DesignConfigurationError} from "@kanbien/design-system/compiler";
test("all19 directions have two fresh deterministic variants and align to existing typography references",()=>{
 const source=layoutProfileSource();assert.equal(source.length,19);assert.equal(buildLayoutProfiles().changed,false);assert.deepEqual(source,layoutProfileSource());
 const maps=new Set<string>();for(const d of source){assert.ok(typographyCalibrations.some(a=>a.id===d.id));assert.equal(d.variants.length,2);for(const v of d.variants){const selected=selectLayoutTreatment(source,{direction:d.id,variant:v.id,overrides:{}});assert.deepEqual(selected.policy,v.policy);maps.add(JSON.stringify(v.policy));}}assert.equal(maps.size,38);
 const minimal=selectLayoutTreatment(source,{direction:"minimalist",variant:"campaign",overrides:{}}),maximal=selectLayoutTreatment(source,{direction:"maximalist",variant:"campaign",overrides:{}});assert.ok(parseFloat(minimal.policy.sectionSpace)>parseFloat(maximal.policy.sectionSpace));assert.ok(minimal.policy.hero.percent<maximal.policy.hero.percent);
});
test("profile values, unknown IDs and invalid whole combinations reject rather than bypassing curated constraints",()=>{
 const profiles=layoutProfileSource();assert.throws(()=>selectLayoutTreatment(profiles,{direction:"neutral",variant:"campaign",overrides:{gutter:"4rem"}}),LayoutInputError);
 for(const raw of[{direction:"missing",variant:"campaign",overrides:{}},{direction:"neutral",variant:"missing",overrides:{}},{direction:"neutral",variant:"campaign",overrides:{schema:"v2"}},{direction:"neutral",variant:"campaign",overrides:{gutter:"SENSITIVE_CANARY"}},{direction:"neutral",variant:"campaign",overrides:null}])assert.throws(()=>selectLayoutTreatment(profiles,raw),e=>e instanceof LayoutInputError&&e.message==="layout.page");
 const root=JSON.parse(readFileSync(new URL("../01.tokens/07.layout/direction-profiles.json",import.meta.url),"utf8"));
 for(const bad of[{...root,schema:"v2"},{...root,directions:[root.directions[0],root.directions[0]]},{...root,directions:[{...root.directions[0],allowed:{...root.directions[0].allowed,gutter:["calc(100vw)"]}}]},{...root,directions:[{...root.directions[0],variants:[]}]}])assert.throws(()=>validateLayoutProfiles(bad),LayoutInputError);
 const custom=JSON.parse(JSON.stringify(root));custom.directions[0].allowed.cardPadding=["1.5rem","2rem","4rem"];const checked=validateLayoutProfiles(custom);assert.throws(()=>selectLayoutTreatment(checked,{direction:"neutral",variant:"editorial",overrides:{cardPadding:"4rem"}}),LayoutInputError);
});
test("product-v7 emits selected layout definitions, rejects mismatches before writes and preserves older product bytes",()=>{
 const root=mkdtempSync(join(tmpdir(),"layout-profile-"));try{
  const registry=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/registry.json",import.meta.url),"utf8"));mkdirSync(join(root,"designs"));writeFileSync(join(root,"registry.json"),JSON.stringify({...registry,designs:[registry.designs[0]]}));
  const source=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/designs/kanbien-default.json",import.meta.url),"utf8")),file=join(root,"designs/kanbien-default.json");writeFileSync(file,JSON.stringify(source));const old=productDesignArtifacts(root);assert.equal(old["layouts.ts"],undefined);
  const good={...source,schema:"kanbien.product-design/v7",typographyRecipe:"neutral",layout:{},typography:{},shells:{},colour:{...source.colour,recipe:"neutral--near-white",version:4},layoutTreatment:{direction:"neutral",variant:"campaign",overrides:{}}};writeFileSync(file,JSON.stringify(good));const result=productDesignArtifacts(root);
  assert.match(result["layouts.ts"]!,/runtime-page-layout\/v1/);assert.doesNotMatch(result["layouts.ts"]!,/layoutProfiles|design-catalogue|allowed|rationale|node:/);assert.match(result["tokens.css"],/--ds-page-section-space: 4rem/);assert.equal(JSON.parse(result["manifest.json"]).designs[0].layoutTreatment.direction,"neutral");
  for(const bad of[{...good,schema:"kanbien.product-design/v6"},{...good,layout:{"layout.page.gutter":{$type:"dimension",$value:"8rem"}}},{...good,typographyRecipe:"historical"},{...good,colour:{...good.colour,recipe:"futuristic--near-white"}},{...good,layoutTreatment:{...good.layoutTreatment,overrides:{gutter:"8rem"}}}]){writeFileSync(file,JSON.stringify(bad));assert.throws(()=>buildProductDesigns(root,"write"),DesignConfigurationError);assert.equal(existsSync(join(root,"generated")),false);}
  writeFileSync(file,JSON.stringify(source));assert.deepEqual(productDesignArtifacts(root),old);
  assert.equal(buildProductDesigns(new URL("../../../products/kanbien-platform/design",import.meta.url).pathname,"check").changed.length,0);
 }finally{rmSync(root,{recursive:true,force:true});}
});
