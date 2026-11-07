import test from "node:test";import assert from "node:assert/strict";
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,existsSync,rmSync,symlinkSync} from "node:fs";import {tmpdir} from "node:os";import {join} from "node:path";
import {validateProductDesignRegistry,productDesignArtifacts,buildProductDesigns} from "../02.resolvers/productDesigns.js";
import {defineFrontendApp,defineProductFrontend,FrontendCompositionError} from "@kanbien/platform-contracts/frontend";
import {DesignConfigurationError} from "@kanbien/design-system/compiler";
import {kanbienPlatformFrontendManifest} from "@kanbien/product-kanbien-platform/frontends";
import {designCatalogueProductManifest} from "@kanbien/product-design-system-catalogue";
const source=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/registry.json",import.meta.url),"utf8"));
test("product registry rejects unsupported keys, defaults, duplicate IDs and escaping sources",()=>{
 for(const change of [(v:any)=>{v.schema="other"},(v:any)=>{v.productId="bad/value"},(v:any)=>{v.defaultDesign="missing"},(v:any)=>{v.designs.push(v.designs[0])},(v:any)=>{v.designs[0].source="../SENSITIVE_CANARY"},(v:any)=>{v.colour="unsupported"}]){
  const value=structuredClone(source);change(value);assert.throws(()=>validateProductDesignRegistry(value),DesignConfigurationError);
 }
});
test("product compilation is deterministic, complete, scoped and selected rather than catalogue-wide",()=>{
 const root=new URL("../../../products/kanbien-platform/design",import.meta.url).pathname;
 const a=productDesignArtifacts(root),b=productDesignArtifacts(root);assert.deepEqual(a,b);
 const metadata=JSON.parse(a["manifest.json"]);assert.equal(metadata.designs.length,2);assert.equal(metadata.fonts.length,4);
 assert.match(a["tokens.css"],/data-ds-product="kanbien-platform"/);assert.match(a["tokens.css"],/data-ds-design="kanbien-editorial"/);
 assert.match(a["tokens.css"],/Lora Variable/);assert.match(a["tokens.css"],/Inter Variable/);
 assert.doesNotMatch(a["registry.ts"],/fontPersonality|assessment|design-catalogue|typographyCalibrations/);
 assert.match(a["font-licenses.txt"],/SIL OPEN FONT LICENSE/);
 assert.equal(buildProductDesigns(root,"check").changed.length,0);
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
 assert.equal(kanbienPlatformFrontendManifest.frontendApps[0].entryModule,"@kanbien/product-kanbien-platform/brochure");
 assert.equal(designCatalogueProductManifest.frontendApps[0].entryModule,"@kanbien/product-design-system-catalogue/browser");
 const app=defineFrontendApp({schema:"kanbien.frontend-app/v1",kind:"browser",appId:"example",packageName:"@kanbien/app-example",displayName:"Example",browserModule:"@kanbien/app-example/browser"});
 assert.equal(defineProductFrontend({productId:"example",app,entryModule:"@kanbien/product-example/browser"}).app.kind,"browser");
 for(const invalid of [{...app,kind:"server"},{...app,mount:()=>{}},{...app,browserModule:"./src/private.ts"}])assert.throws(()=>defineFrontendApp(invalid),FrontendCompositionError);
 assert.throws(()=>defineProductFrontend({productId:"example",app,entryModule:"@kanbien/app-example/browser"}),FrontendCompositionError);
});
