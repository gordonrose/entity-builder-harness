import test from "node:test";import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {colourCatalogue,resolveColourSelection} from "../colour/index.js";
import {validateColourCatalogue} from "../01.tokens/schema/colour-catalogue.schema.js";
import {buildColours} from "../02.resolvers/buildColours.js";
import {ColourInputError,contrastRatio,toOklch,isDirectionPolicy,directionColourStrategies,colourRoles,validateNearWhiteSurfaces,validateColourPolicy,defineRuntimeColour,colourEngineVersion} from "@kanbien/design-system/colour";
import {createHash} from "node:crypto";
import {assessColourCoverage} from "../02.resolvers/colourCoverage.js";
test("all2280 registered preset/recipe combinations are deterministic, complete and contrast-valid",()=>{
 let count=0;assert.equal(colourCatalogue.directions.length,19);assert.equal(colourCatalogue.presets.length,12);
 for(const direction of colourCatalogue.directions){assert.equal(direction.recipes.length,10);
  assert.equal(direction.recipes.filter(r=>r.version===1).length,3);
  assert.deepEqual(direction.recipes.filter(r=>isDirectionPolicy(r.policy)).map(r=>isDirectionPolicy(r.policy)&&r.policy.strategy),directionColourStrategies);
  for(const recipe of direction.recipes)for(const preset of colourCatalogue.presets){
   const selection={primary:preset.hex,secondary:null,theme:"light" as const};
   const a=resolveColourSelection(direction.direction,recipe.id,selection);assert.deepEqual(a,resolveColourSelection(direction.direction,recipe.id,selection));
   assert.equal(a.selection.primary,preset.hex);assert.equal(a.pairs.length,26);
   const palette=new Set([...Object.values(a.families).flat().map(s=>s.hex),...Object.values(a.surfacePalette).map(s=>s.hex)]);
   for(const [name,swatch]of Object.entries(a.surfacePalette))assert.equal(swatch.hex,a.roles[name==="banner"?"banner.background":`surface.${name}` as "surface.page"|"surface.section"|"surface.raised"]);
   for(const role of colourRoles.filter(r=>r.startsWith("surface.")||r.endsWith(".background")||["action.primary.hover","action.primary.active","accent.subtle"].includes(r)))assert.ok(palette.has(a.roles[role]),`${direction.direction}/${recipe.id}/${preset.id}/${role} is unlisted`);
   if(isDirectionPolicy(a.policy)&&a.policy.strategy==="inverse-contrast")assert.equal(a.roles["surface.page"],a.resolved.primary);
   for(const pair of a.pairs)assert.ok(contrastRatio(a.roles[pair.foreground],a.roles[pair.background])>=pair.minimum);
   for(const family of Object.values(a.families))for(let i=1;i<family.length;i++)assert.ok(toOklch(family[i-1]!.hex).l>toOklch(family[i]!.hex).l);
   count++;
  }
 }assert.equal(count,2280);const generated=buildColours("check");assert.equal(generated.changed,false);assert.equal(generated.darkCombinations,1596);
});
test("all1596 v4 cases have unique applied palettes, twelve reachable compositions and meaningful preset separation",()=>{
 const coverage=assessColourCoverage(colourCatalogue);
 assert.equal(coverage.cases,1596);assert.equal(coverage.distinctPalettes,1596);
 assert.deepEqual(coverage.duplicates,[]);assert.deepEqual(coverage.nearDuplicates,[]);assert.ok(coverage.minimumSeparation>=.04);
 for(const direction of colourCatalogue.directions){assert.equal(direction.compositions.length,12);
  const recipe=direction.recipes.find(r=>r.version===4)!;
  for(const c of direction.compositions){const result=resolveColourSelection(direction.direction,recipe.id,{primary:c.request,secondary:null,theme:"light"});
   assert.equal(result.mapping?.composition,c.palette.id);assert.equal(result.mapping?.anchorFamily.id,c.family);
   const parent=direction.palettes.find(p=>p.palette.id===c.family)!.palette;
   assert.equal(c.palette.neutral,parent.neutral);
   for(const name of["page","section","raised"]as const){assert.equal(c.palette.surfaces[name],parent.surfaces[name]);assert.equal(result.surfacePalette[name].hex,parent.surfaces[name]);assert.equal(result.surfacePalette[name].source,"authored");}
  }
 }
 const broken=structuredClone(colourCatalogue),d=broken.directions[0]!,r=d.recipes.find(r=>r.version===4)!;
 assert.ok(isDirectionPolicy(r.policy)&&r.policy.schema==="kanbien.colour-policy/v4");
 if(isDirectionPolicy(r.policy)&&r.policy.schema==="kanbien.colour-policy/v4"){
  const a=r.policy.compositions.find(c=>c.request==="#DC2626")!,b=r.policy.compositions.find(c=>c.request==="#EA580C")!;
  assert.equal(a.family,b.family);Object.assign(b.palette,{...a.palette,id:b.palette.id});
 }
 const failed=assessColourCoverage(broken);assert.ok(failed.duplicates.length>0);assert.ok(failed.nearDuplicates.length>0);
});
test("legacy product role values retain their pre-accent fingerprints",()=>{
 const cases=[{direction:"neutral",recipe:"neutral--quiet",primary:"#2563EB",secondary:null,hash:"695124c7b7d2b22c57e686dc4695a927ecb4cd629bff54f564b9992844558752"},
  {direction:"emotional",recipe:"emotional--tinted",primary:"#9333EA",secondary:"#D97706",hash:"d501ef5f554df7709e37dd2392f4f86225d223a2b8718f370595dbef182b5f4b"}];
 for(const c of cases){const result=resolveColourSelection(c.direction,c.recipe,{primary:c.primary as `#${string}`,secondary:c.secondary as `#${string}`|null,theme:"light"});
  const old=Object.fromEntries(Object.entries(result.variables).filter(([key])=>!key.startsWith("--ds-colour-accent-")));
  assert.equal(createHash("sha256").update(JSON.stringify(old)).digest("hex"),c.hash);
 }
});
test("catalogue selection cannot cross direction, accept unknown recipes or override role rules",()=>{
 const selection={primary:"#2563EB" as const,secondary:null,theme:"light" as const};
 assert.throws(()=>resolveColourSelection("neutral","playful--quiet",selection),ColourInputError);
 assert.throws(()=>resolveColourSelection("unregistered","neutral--quiet",selection),ColourInputError);
 const read=(p:string)=>JSON.parse(readFileSync(new URL("../01.tokens/06.colour/"+p,import.meta.url),"utf8"));
 const presets=read("primary-presets.json"),registry=read("registry.json"),records=registry.directions.map((id:string)=>read("pairings/"+id+".json"));
 const palettes=registry.directions.map((id:string)=>read("directions/"+id+".json")),references=read("references.json");
 for(const change of [(p:any,r:any,d:any)=>{p.presets[1]=p.presets[0]},(p:any,r:any,d:any)=>{r.directions[1]=r.directions[0]},
  (p:any,r:any,d:any)=>{d[0].recipes[0].policy.primaryChroma=50},(p:any,r:any,d:any)=>{d[0].recipes[0].status="approved"},
  (p:any,r:any,d:any)=>{d[0].recipes.pop()},(p:any,r:any,d:any)=>{d[0].recipes[1]=d[0].recipes[0]},
  (p:any,r:any,d:any)=>{d[0].recipes[0].version=1},(p:any,r:any,d:any)=>{d[0].recipes[0].version=2},(p:any,r:any,d:any)=>{d[0].recipes[0].policy.application="inverse"}]){
  const p=structuredClone(presets),r=structuredClone(registry),d=structuredClone(records);change(p,r,d);assert.throws(()=>validateColourCatalogue(p,r,d,palettes,references),ColourInputError);
 }
 const bad=structuredClone(palettes);bad[0].families[0].references=["unregistered"];
 assert.throws(()=>validateColourCatalogue(presets,registry,records,bad,references),ColourInputError);
 for(const field of["neutral","page","section","raised"]){
  const bad=structuredClone(palettes),composition=bad[0].compositions[0],sibling=bad[0].families.find((f:any)=>f.palette.id!==composition.family).palette;
  if(field==="neutral")composition.palette.neutral=sibling.neutral;
  else composition.palette.surfaces[field]=sibling.surfaces[field];
  assert.throws(()=>validateColourCatalogue(presets,registry,records,bad,references),e=>e instanceof ColourInputError&&e.message==="Invalid colour configuration.");
 }
});
test("Neutral blue retains slate reading surfaces rather than borrowing sage",()=>{
 const result=resolveColourSelection("neutral","neutral--same-hue",{primary:"#2563EB",secondary:null,theme:"light"});
 assert.equal(result.mapping?.family.id,"neutral-slate-blue");
 assert.deepEqual(Object.fromEntries(Object.entries(result.surfacePalette).map(([name,s])=>[name,s.hex])),{page:"#EEF2F6",section:"#DCE5EE",raised:"#FFFFFF",banner:"#395D7B"});
});
test("all19 near-white pairings retain direction/hero and enforce reading bounds for presets, custom and grey requests",()=>{
 let count=0;
 for(const direction of colourCatalogue.directions){
  const recipe=direction.recipes.find(r=>r.id===direction.direction+"--near-white")!;assert.ok(isDirectionPolicy(recipe.policy));
  const runtime=defineRuntimeColour({schema:"kanbien.runtime-colour/v3",productId:"sample",designId:"sample",recipe:recipe.id,recipeVersion:4,engineVersion:colourEngineVersion,selection:{primary:"#2563EB",secondary:null,theme:"light"},policy:recipe.policy});
  assert.equal(runtime.recipe,recipe.id);
  for(const primary of[...colourCatalogue.presets.map(p=>p.hex),"#808080","#FFFFFF","#000000","#123456"]as const)for(const secondary of[null,"#FF00FF"]as const){
   const selection={primary,secondary,theme:"light"as const},a=resolveColourSelection(direction.direction,recipe.id,selection),old=resolveColourSelection(direction.direction,direction.direction+"--contrasting-accent",selection);
   const surfaces={page:a.roles["surface.page"],section:a.roles["surface.section"],raised:a.roles["surface.raised"]};validateNearWhiteSurfaces(surfaces);
   assert.deepEqual(surfaces,{page:"#FAFAFA",section:"#F4F4F4",raised:"#FFFFFF"});
   assert.equal(a.mapping?.family.id,old.mapping?.family.id);assert.equal(a.resolved.primary,old.resolved.primary);assert.equal(a.roles["banner.background"],old.roles["banner.background"]);
   for(const family of["primary","secondary","accent","success","warning","error","info"]as const)assert.deepEqual(a.families[family],old.families[family]);
   for(const pair of a.pairs)assert.ok(pair.ratio>=pair.minimum);count++;
  }
  const bad=structuredClone(recipe.policy);assert.ok(isDirectionPolicy(bad)&&bad.schema==="kanbien.colour-policy/v4");
  if(isDirectionPolicy(bad)&&bad.schema==="kanbien.colour-policy/v4"){
   for(const role of["page","section","raised"]as const){const value=structuredClone(bad);Object.assign(value.compositions[0]!.palette.surfaces,{[role]:"#808080"});assert.throws(()=>validateColourPolicy(value),ColourInputError);}
   const {compositions,...base}=bad;assert.throws(()=>validateColourPolicy({...base,schema:"kanbien.colour-policy/v3"}),ColourInputError);
  }
 }
 assert.equal(count,608);
 for(const surfaces of[{page:"#EEEEEE",section:"#F4F4F4",raised:"#FFFFFF"},{page:"#E0FFF0",section:"#F4F4F4",raised:"#FFFFFF"},{page:"#FAFAFA",section:"#F4F4F4",raised:"#FFFFFF",banner:"#000000"}])assert.throws(()=>validateNearWhiteSurfaces(surfaces),ColourInputError);
});
