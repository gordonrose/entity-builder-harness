import test from "node:test";import assert from "node:assert/strict";
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync,existsSync} from "node:fs";import {tmpdir} from "node:os";import {join} from "node:path";
import {shellTemplateSource,buildShellTemplates} from "../02.resolvers/buildShellTemplates.js";
import {validateShellTemplates,selectShellTemplate} from "../01.tokens/schema/shell-templates.schema.js";
import {productDesignArtifacts,buildProductDesigns} from "../02.resolvers/productDesigns.js";
import {DesignConfigurationError} from "@kanbien/design-system/compiler";
test("shell browser entry contains generated policies only, without Node/compiler or source JSON",()=>{
 const entry=readFileSync(new URL("../dist/shells/index.js",import.meta.url),"utf8"),generated=readFileSync(new URL("../dist/01.tokens/generated/shell-templates.js",import.meta.url),"utf8");
 assert.match(entry,/generated\/shell-templates/);assert.doesNotMatch(entry+generated,/node:|compiler|\.json|products\/|02\.resolvers/);
});
test("versioned shell recipes are fresh, deterministic and select only supported overrides",()=>{
 const templates=shellTemplateSource();assert.equal(templates.length,11);assert.equal(buildShellTemplates().changed,false);assert.deepEqual(shellTemplateSource(),templates);
 assert.equal(selectShellTemplate(templates,{template:"workspace",version:2,overrides:{}}).policy.schema,"kanbien.shell-layout/v2");
 assert.equal(selectShellTemplate(templates,{template:"workspace",version:3,overrides:{}}).policy.schema,"kanbien.shell-layout/v3");
 assert.equal(selectShellTemplate(templates,{template:"dashboard",version:4,overrides:{panelOrder:["primary-panel","tertiary-panel","secondary-panel"]}}).policy.schema,"kanbien.shell-layout/v4");
 assert.throws(()=>selectShellTemplate(templates,{template:"workspace",version:4,overrides:{}}),DesignConfigurationError);
 const selection=selectShellTemplate(templates,{template:"workspace",version:1,overrides:{mainMinimum:"24rem"}});assert.equal(selection.policy.mainMinimum,"24rem");
 for(const p of[{template:"workspace",version:5,overrides:{}},{template:"missing",version:1,overrides:{}},{template:"workspace",version:1,overrides:{typo:true}},{template:"workspace",version:1,overrides:{mainMinimum:"SENSITIVE_CANARY"}},{template:"workspace",version:1,overrides:null},{template:"workspace",version:1}])assert.throws(()=>selectShellTemplate(templates,p),e=>e instanceof DesignConfigurationError&&!e.message.includes("SENSITIVE_CANARY"));
 for(const value of[{schema:"v2",templates},{schema:"kanbien.shell-templates/v1",templates:[templates[0],templates[0]]},{schema:"kanbien.shell-templates/v1",templates:[{...templates[0],parameters:["mode"]}]}])assert.throws(()=>validateShellTemplates(value),DesignConfigurationError);
});
test("product-v6 compiles only selected shell literals; v5 bytes and brochure assets stay unchanged",()=>{
 const root=mkdtempSync(join(tmpdir(),"design-shell-"));try{
  const registry=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/registry.json",import.meta.url),"utf8"));mkdirSync(join(root,"designs"));writeFileSync(join(root,"registry.json"),JSON.stringify({...registry,designs:[registry.designs[0]]}));
  const source=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/designs/kanbien-default.json",import.meta.url),"utf8")),file=join(root,"designs/kanbien-default.json");
  writeFileSync(file,JSON.stringify(source));const old=productDesignArtifacts(root);
  const good={...source,schema:"kanbien.product-design/v6",shells:{workspace:{template:"workspace",version:1,overrides:{mainMinimum:"24rem"}}}};
  writeFileSync(file,JSON.stringify(good));const output=productDesignArtifacts(root);assert.deepEqual(productDesignArtifacts(root),output);
  assert.match(output["registry.ts"],/runtime-design-registry\/v3/);assert.match(output["registry.ts"],/24rem/);assert.doesNotMatch(output["registry.ts"],/editorial|dashboard|description|parameters|design-catalogue/);
  assert.equal(JSON.parse(output["manifest.json"]).designs[0].shells.workspace.template,"workspace");
  writeFileSync(file,JSON.stringify({...good,shells:{workspace:{template:"workspace",version:2,overrides:{}}}}));const extended=productDesignArtifacts(root);assert.match(extended["registry.ts"],/shell-layout\/v2/);assert.match(extended["registry.ts"],/toolbar-start/);assert.equal(JSON.parse(extended["manifest.json"]).designs[0].shells.workspace.version,2);
  const v3Policy=selectShellTemplate(shellTemplateSource(),{template:"workspace",version:3,overrides:{}}).policy;
  writeFileSync(file,JSON.stringify({...good,shells:{workspace:{template:"workspace",version:3,overrides:{sides:{...v3Policy.sides,"secondary-panel":{side:"end",mode:"overlay",width:"quarter",overlayPlacement:"beside-primary"}}}}}}));
  const disclosure=productDesignArtifacts(root);assert.match(disclosure["registry.ts"],/shell-layout\/v3/);assert.match(disclosure["registry.ts"],/beside-primary/);assert.equal(JSON.parse(disclosure["manifest.json"]).designs[0].shells.workspace.version,3);
  writeFileSync(file,JSON.stringify({...good,shells:{workspace:{template:"dashboard",version:4,overrides:{panelOrder:["primary-panel","tertiary-panel","secondary-panel"]}}}}));
  const ordered=productDesignArtifacts(root);assert.match(ordered["registry.ts"],/shell-layout\/v4/);assert.match(ordered["registry.ts"],/tertiary-panel/);assert.equal(JSON.parse(ordered["manifest.json"]).designs[0].shells.workspace.version,4);
  for(const name of["tokens.css","fonts.css","font-licenses.txt","colours.ts"] as const)assert.equal(output[name],old[name]);
  for(const bad of[{...good,schema:"kanbien.product-design/v5"},{...good,shells:{}},{...good,shells:{workspace:{template:"workspace",version:5,overrides:{}}}},{...good,shells:{workspace:{template:"workspace",version:1,overrides:{mainMinimum:"0rem"}}}}]){
   writeFileSync(file,JSON.stringify(bad));assert.throws(()=>buildProductDesigns(root,"write"),DesignConfigurationError);assert.equal(existsSync(join(root,"generated")),false);
  }
  const current=new URL("../../../products/kanbien-platform/design",import.meta.url).pathname;assert.equal(buildProductDesigns(current,"check").changed.length,0);
 }finally{rmSync(root,{recursive:true,force:true});}
});
