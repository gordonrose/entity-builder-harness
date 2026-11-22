import test from "node:test";import assert from "node:assert/strict";
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,existsSync,rmSync,symlinkSync} from "node:fs";import {tmpdir} from "node:os";import {join} from "node:path";
import {validateProductDesignRegistry,productDesignArtifacts,buildProductDesigns} from "../02.resolvers/productDesigns.js";
import {defineFrontendApp,defineProductFrontend,FrontendCompositionError} from "@kanbien/platform-contracts/frontend";
import {DesignConfigurationError} from "@kanbien/design-system/compiler";
import {kanbienPlatformFrontendManifest} from "@kanbien/product-kanbien-platform-frontend";
import {designCatalogueProductManifest} from "@kanbien/product-design-system-catalogue";
const source=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/registry.json",import.meta.url),"utf8"));
test("product can explicitly select near-white without bundling catalogue data or changing existing selections",()=>{
 const root=mkdtempSync(join(tmpdir(),"product-near-white-"));try{
  mkdirSync(join(root,"designs"));writeFileSync(join(root,"registry.json"),JSON.stringify({...source,designs:[source.designs[0]]}));
  const good=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/designs/kanbien-default.json",import.meta.url),"utf8"));
  const {themes,regions,...v2}=good;
  writeFileSync(join(root,"designs/kanbien-default.json"),JSON.stringify({...v2,schema:"kanbien.product-design/v2",colour:{...good.colour,recipe:"neutral--near-white"}}));
  const output=productDesignArtifacts(root);assert.match(output["colours.ts"],/neutral--near-white/);assert.match(output["colours.ts"],/kanbien.runtime-colour\/v3/);
  assert.match(output["tokens.css"],/--ds-colour-surface-page: #FAFAFA;/);assert.match(output["tokens.css"],/--ds-colour-surface-section: #F4F4F4;/);assert.match(output["tokens.css"],/--ds-colour-surface-raised: #FFFFFF;/);
  assert.doesNotMatch(output["colours.ts"],/colourCatalogue|rationale|reviewedOn/);
 }finally{rmSync(root,{recursive:true,force:true});}
});
test("product registry rejects unsupported keys, defaults, duplicate IDs and escaping sources",()=>{
 for(const change of [(v:any)=>{v.schema="other"},(v:any)=>{v.productId="bad/value"},(v:any)=>{v.defaultDesign="missing"},(v:any)=>{v.designs.push(v.designs[0])},(v:any)=>{v.designs[0].source="../SENSITIVE_CANARY"},(v:any)=>{v.colour="unsupported"}]){
  const value=structuredClone(source);change(value);assert.throws(()=>validateProductDesignRegistry(value),DesignConfigurationError);
 }
});
test("product compilation is deterministic, complete, scoped and selected rather than catalogue-wide",()=>{
 const root=new URL("../../../products/kanbien-platform/design",import.meta.url).pathname;
 const a=productDesignArtifacts(root),b=productDesignArtifacts(root);assert.deepEqual(a,b);
 const metadata=JSON.parse(a["manifest.json"]);assert.equal(metadata.designs.length,8);assert.equal(metadata.fonts.length,18);
 assert.match(a["tokens.css"],/data-ds-product="kanbien-platform"/);assert.match(a["tokens.css"],/data-ds-design="kanbien-editorial"/);
 assert.match(a["tokens.css"],/Lora Variable/);assert.match(a["tokens.css"],/Inter Variable/);
 assert.match(a["tokens.css"],/--ds-colour-surface-page:/);assert.match(a["tokens.css"],/--ds-colour-text-primary:/);
 assert.equal(metadata.schema,"kanbien.compiled-product-designs/v2");
 assert.equal(metadata.designs[0].colour.primary,"#2563EB");assert.equal(metadata.designs[1].colour.recipe,"emotional--nearby-hue");
 assert.equal(metadata.designs[0].colour.version,4);assert.notEqual(metadata.designs[0].colour.resolved.primary,metadata.designs[0].colour.primary);
 assert.match(a["colours.ts"],/defineRuntimeColour/);assert.match(a["colours.ts"],/neutral--same-hue/);assert.match(a["colours.ts"],/emotional--nearby-hue/);
 assert.match(a["colours.ts"],/kanbien.runtime-colour\/v5/);assert.doesNotMatch(a["colours.ts"],/reviewedOn|rationale|figma|horror-|sci-fi-|urban-/);
 for(const design of metadata.designs){assert.deepEqual(design.colour.themes.supported,["light","dark","desert"]);assert.equal(design.colour.theme,"light");}
 assert.doesNotMatch(a["colours.ts"],/colourCatalogue|fontPersonality|playful--quiet|design-catalogue/);
 assert.doesNotMatch(a["registry.ts"],/fontPersonality|assessment|design-catalogue|typographyCalibrations/);
 assert.match(a["font-licenses.txt"],/SIL OPEN FONT LICENSE/);
 assert.equal(buildProductDesigns(root,"check").changed.length,0);
});
test("six complete designs coordinate registered typography, colour direction and layout without changing the article renderer",()=>{
 const root=new URL("../../../products/kanbien-platform/design",import.meta.url).pathname,output=productDesignArtifacts(root),metadata=JSON.parse(output["manifest.json"]);
 const selections=[
  ["minimalist","minimalist","muted-accent","Inter Variable","Inter Variable","32px","40rem"],
  ["authoritative","authoritative","contrasting-accent","Literata Variable","Source Sans 3 Variable","40px","44rem"],
  ["historical","historical","nearby-hue","EB Garamond Variable","Literata Variable","32px","42rem"],
  ["futuristic","futuristic--extended-systems","high-contrast-accent","Electrolize","Exo 2 Variable","24px","46rem"],
  ["playful","playful--storybook-confection","contrasting-accent","Bubblegum Sans","Figtree Variable","24px","42rem"],
  ["romantic","romantic--lyrical-serif","muted-accent","Bellefair","Petrona Variable","40px","40rem"],
 ];
 for(const [direction,typography,relationship,heading,body,gutter,reading]of selections){
  const id="kanbien-"+direction,entry=metadata.designs.find((d:any)=>d.id===id);assert.ok(entry);
  assert.equal(entry.recipe,typography);assert.equal(entry.colour.recipe,direction+"--"+relationship);assert.equal(entry.colour.mapping.direction,direction);
  assert.equal(entry.colour.pairs.length,26);for(const pair of entry.colour.pairs)assert.ok(pair.ratio>=pair.minimum);
  const block=output["tokens.css"].split(`[data-ds-product="kanbien-platform"][data-ds-design="${id}"] {`)[1]!.split("}")[0]!;
  assert.ok(block.includes(`--ds-typography-title-font-family: "${heading}"`));assert.ok(block.includes(`--ds-typography-paragraph-font-family: "${body}"`));
  assert.ok(block.includes(`--ds-layout-page-gutter: ${gutter};`));assert.ok(block.includes(`--ds-layout-container-reading-max: ${reading};`));
 }
 assert.equal(metadata.designs[0].id,"kanbien-default");assert.equal(metadata.designs[1].id,"kanbien-editorial");
 assert.doesNotMatch(output["colours.ts"],/fontPersonality|colourCatalogue|reviewedOn|rationale/);
});
test("product v2 colour selections fail before writes for invalid recipe, version, seed or theme",()=>{
 const root=mkdtempSync(join(tmpdir(),"product-colour-"));try{
  mkdirSync(join(root,"designs"));writeFileSync(join(root,"registry.json"),JSON.stringify({...source,designs:[source.designs[0]]}));
  const good=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/designs/kanbien-default.json",import.meta.url),"utf8"));
  const {themes,regions,...v2}=good;
  for(const patch of [{recipe:"SENSITIVE_CANARY"},{version:2},{version:3},{primary:"SENSITIVE_CANARY"},{theme:"dark"},{extra:true}]){
   writeFileSync(join(root,"designs/kanbien-default.json"),JSON.stringify({...v2,schema:"kanbien.product-design/v2",colour:{...good.colour,...patch}}));
   assert.throws(()=>buildProductDesigns(root,"write"),e=>e instanceof DesignConfigurationError&&!e.message.includes("SENSITIVE_CANARY"));
   assert.equal(existsSync(join(root,"generated")),false);
  }
 }finally{rmSync(root,{recursive:true,force:true});}
});
test("product v3 selects complete themes, supports a dark default and rejects invalid capability before writes",()=>{
 const root=mkdtempSync(join(tmpdir(),"product-theme-"));try{
  mkdirSync(join(root,"designs"));writeFileSync(join(root,"registry.json"),JSON.stringify({...source,defaultDesign:"kanbien-historical",designs:[source.designs.find((d:any)=>d.id==="kanbien-historical")]}));
  const file=join(root,"designs/kanbien-historical.json"),current=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/designs/kanbien-historical.json",import.meta.url),"utf8"));
  const {regions,...legacy}=current;
  const good={...legacy,schema:"kanbien.product-design/v3",themes:{supported:["light","dark"],default:"light"}};
  writeFileSync(file,JSON.stringify(good));const normal=productDesignArtifacts(root);assert.match(normal["colours.ts"],/kanbien.runtime-colour\/v4/);assert.match(normal["colours.ts"],/oklch-srgb-v6/);
  const dark={...good,themes:{...good.themes,default:"dark"},colour:{...good.colour,theme:"dark"}};
  writeFileSync(file,JSON.stringify(dark));const output=productDesignArtifacts(root),metadata=JSON.parse(output["manifest.json"]);
  assert.equal(metadata.designs[0].colour.theme,"dark");assert.equal(metadata.designs[0].colour.themes.default,"dark");assert.notEqual(output["tokens.css"],normal["tokens.css"]);
  for(const mutate of[(v:any)=>{v.themes.supported=["light"]},(v:any)=>{v.themes.supported=["light","desert"]},(v:any)=>{v.themes.default="dark"},(v:any)=>{v.colour.recipe="neutral--quiet"},(v:any)=>{v.themes.extra=true},(v:any)=>{v.schema="kanbien.product-design/v2"}]){
   const bad=structuredClone(good);mutate(bad);writeFileSync(file,JSON.stringify(bad));assert.throws(()=>buildProductDesigns(root,"write"),DesignConfigurationError);assert.equal(existsSync(join(root,"generated")),false);
  }
 }finally{rmSync(root,{recursive:true,force:true});}
});
test("product v4 explicitly compiles Desert defaults and rejects partial, stale or inconsistent capabilities before writes",()=>{
 const root=mkdtempSync(join(tmpdir(),"product-desert-"));try{
  mkdirSync(join(root,"designs"));writeFileSync(join(root,"registry.json"),JSON.stringify({...source,designs:[source.designs[0]]}));
  const {regions,...current}=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/designs/kanbien-default.json",import.meta.url),"utf8")),good={...current,schema:"kanbien.product-design/v4"},file=join(root,"designs/kanbien-default.json");
  const desert={...good,themes:{...good.themes,default:"desert"},colour:{...good.colour,theme:"desert"}};
  writeFileSync(file,JSON.stringify(desert));const output=productDesignArtifacts(root),meta=JSON.parse(output["manifest.json"]).designs[0].colour;
  assert.equal(meta.theme,"desert");assert.equal(meta.themes.default,"desert");assert.match(output["colours.ts"],/kanbien.runtime-colour\/v5/);assert.match(output["colours.ts"],/oklch-srgb-v7/);assert.match(output["tokens.css"],/--ds-colour-surface-page: #F7F0E4;/);
  for(const mutate of[(v:any)=>{v.themes.supported=["light","dark"]},(v:any)=>{v.themes.supported=["light","desert","desert"]},(v:any)=>{v.themes.default="desert"},(v:any)=>{v.schema="kanbien.product-design/v3"},(v:any)=>{v.colour.recipe="neutral--quiet"}]){const bad=structuredClone(good);mutate(bad);writeFileSync(file,JSON.stringify(bad));assert.throws(()=>buildProductDesigns(root,"write"),DesignConfigurationError);assert.equal(existsSync(join(root,"generated")),false);}
 }finally{rmSync(root,{recursive:true,force:true});}
});
test("version4 relationship recipes compile only the selected direction candidates and inverse roles",()=>{
 const root=mkdtempSync(join(tmpdir(),"product-colour-v2-"));try{
  mkdirSync(join(root,"designs"));writeFileSync(join(root,"registry.json"),JSON.stringify({...source,designs:[source.designs[0]]}));
  const good=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/designs/kanbien-default.json",import.meta.url),"utf8"));
  for(const strategy of ["same-hue","nearby-hue","contrasting-accent","muted-accent","high-contrast-accent","inverse-contrast"]){
   writeFileSync(join(root,"designs/kanbien-default.json"),JSON.stringify({...good,colour:{...good.colour,recipe:"neutral--"+strategy,version:4}}));
   const outputs=productDesignArtifacts(root),manifest=JSON.parse(outputs["manifest.json"]);
   assert.match(outputs["tokens.css"],/--ds-colour-accent-background:/);assert.equal(manifest.designs[0].colour.version,4);
   assert.equal(manifest.designs[0].colour.pairs.length,26);assert.match(outputs["colours.ts"],new RegExp('"strategy": "'+strategy+'"'));
   assert.doesNotMatch(outputs["colours.ts"],/colourCatalogue|playful--|primary-presets/);
   if(strategy==="inverse-contrast")assert.ok(outputs["tokens.css"].includes("--ds-colour-surface-page: "+manifest.designs[0].colour.resolved.primary));
  }
 }finally{rmSync(root,{recursive:true,force:true});}
});
test("invalid sources and symlink escapes cannot write generated outputs; check never creates output",()=>{
 const root=mkdtempSync(join(tmpdir(),"product-design-")),foreign=mkdtempSync(join(tmpdir(),"foreign-design-"));try{
  mkdirSync(join(root,"designs"));writeFileSync(join(root,"registry.json"),JSON.stringify({...source,designs:[source.designs[0]]}));
  const file=join(root,"designs/kanbien-default.json");writeFileSync(file,JSON.stringify({schema:"kanbien.product-design/v1",recipe:"SENSITIVE_CANARY",layout:{},typography:{}}));
  assert.throws(()=>buildProductDesigns(root,"write"),DesignConfigurationError);assert.equal(existsSync(join(root,"generated")),false);
  writeFileSync(file,JSON.stringify({schema:"kanbien.product-design/v1",recipe:"neutral",layout:{},typography:{}}));
  assert.throws(()=>buildProductDesigns(root,"check"),DesignConfigurationError);assert.equal(existsSync(join(root,"generated")),false);
  const foreignFile=join(foreign,"design.json");writeFileSync(foreignFile,readFileSync(file));
  rmSync(file);symlinkSync(foreignFile,file);assert.throws(()=>buildProductDesigns(root,"write"),error=>error instanceof DesignConfigurationError&&error.code==="registry.source");
 }finally{rmSync(root,{recursive:true,force:true});rmSync(foreign,{recursive:true,force:true});}
});
test("frontend registration remains browser metadata, not a server app or private entry",()=>{
 assert.equal(kanbienPlatformFrontendManifest.frontendApps[0].entryModule,"@kanbien/product-kanbien-platform-frontend/brochure");
 assert.equal(designCatalogueProductManifest.frontendApps[0].entryModule,"@kanbien/product-design-system-catalogue/browser");
 const app=defineFrontendApp({schema:"kanbien.frontend-app/v1",kind:"browser",appId:"example",packageName:"@kanbien/app-example",displayName:"Example",browserModule:"@kanbien/app-example/browser"});
 assert.equal(defineProductFrontend({productId:"example",app,entryModule:"@kanbien/product-example/browser"}).app.kind,"browser");
 for(const invalid of [{...app,kind:"server"},{...app,mount:()=>{}},{...app,browserModule:"./src/private.ts"}])assert.throws(()=>defineFrontendApp(invalid),FrontendCompositionError);
 assert.throws(()=>defineProductFrontend({productId:"example",app,entryModule:"@kanbien/app-example/browser"}),FrontendCompositionError);
 assert.equal(defineProductFrontend({productId:"example",app,entryModule:"@kanbien/product-example-frontend/browser"}).productId,"example");
 for(const entryModule of ["@kanbien/product-other-frontend/browser","@kanbien/product-example-anything/browser","@kanbien/product-example-frontend/src/private","@kanbien/product-example-frontend/../private"])
  assert.throws(()=>defineProductFrontend({productId:"example",app,entryModule}),FrontendCompositionError);
});
