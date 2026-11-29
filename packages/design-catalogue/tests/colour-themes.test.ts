import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {colourCatalogue,resolveColourSelection,availableColourThemes} from "../colour/index.js";
import {compileColourThemePolicy,validateColourThemeSets} from "../01.tokens/schema/colour-themes.schema.js";
import {resolveColours,defineRuntimeColour,validateThemedColourPolicy,validateDarkSurfaces,validateDesertSurfaces,ColourInputError,colourDesertEngineVersion,colourThemeEngineVersion,isDirectionPolicy,contrastRatio,type ThemedColourPolicy} from "@kanbien/design-system/colour";
const input={primary:"#2563EB",secondary:null,theme:"light"}as const;
test("Desert covers all1596 presets and retains both prior themes, anchors, parent surfaces and contrast",()=>{
 let cases=0;
 for(const d of colourCatalogue.directions)for(const r of d.recipes.filter(r=>r.version===4)){
  assert.ok(isDirectionPolicy(r.policy)&&r.policy.schema==="kanbien.colour-policy/v4");
  const old=compileColourThemePolicy(r.policy,d.themeSet!),p=compileColourThemePolicy(r.policy,d.themeSet!,true);
  assert.equal(p.schema,"kanbien.colour-policy/v6");if(p.schema!=="kanbien.colour-policy/v6")throw Error("expected Desert");
  for(const theme of["light","dark"]as const){const before=resolveColours({...input,theme},old),after=resolveColours({...input,theme},p);assert.deepEqual(after.roles,before.roles);assert.deepEqual(after.families,before.families);}
  for(const primary of colourCatalogue.presets.map(s=>s.hex)){
   const result=resolveColourSelection(d.direction,r.id,{...input,primary,theme:"desert"}),normal=resolveColours({...input,primary},r.policy),treatment=d.themeSet!.desert!.find(f=>f.family===result.mapping!.anchorFamily.id)!;
   assert.equal(result.engineVersion,colourDesertEngineVersion);assert.equal(result.selection.theme,"desert");assert.equal(result.mapping!.strategy,r.policy.strategy);
   assert.equal(result.mapping!.composition,normal.mapping!.composition);assert.deepEqual(result.mapping!.family.primaryAnchors,normal.mapping!.family.primaryAnchors);
   validateDesertSurfaces(Object.fromEntries(["page","section","raised"].map(k=>[k,result.surfacePalette[k as "page"].hex])));
   for(const name of["page","section","raised"]as const){assert.equal(result.roles[`surface.${name}`],treatment.surfaces[name]);assert.equal(result.surfacePalette[name].source,"authored");}
   assert.equal(result.roles["banner.background"],normal.roles["banner.background"]);for(const pair of result.pairs)assert.ok(pair.ratio>=pair.minimum);cases++;
  }
 }
 assert.equal(cases,1596);
});
test("Desert rejects incomplete, cool, dark, arbitrary and stale contracts and retains request edges",()=>{
 const d=colourCatalogue.directions[0]!,r=d.recipes.find(r=>r.id==="neutral--near-white")!;assert.ok(isDirectionPolicy(r.policy)&&r.policy.schema==="kanbien.colour-policy/v4");
 const p=compileColourThemePolicy(r.policy,d.themeSet!,true);
 for(const mutate of[(v:any)=>{delete v.themes.desert},(v:any)=>{v.themes.desert.palettes[0].surfaces.page="#FFFFFF"},(v:any)=>{v.themes.desert.palettes[0].surfaces.page="#EEF2F6"},(v:any)=>{v.themes.desert.palettes[0].surfaces.page="#111111"},(v:any)=>{v.themes.desert.direction="historical"},(v:any)=>{v.themes.desert.strategy="inverse-contrast"},(v:any)=>{v.themes.desert.compositions[0].request="#010203"}]){const bad=structuredClone(p);mutate(bad);assert.throws(()=>validateThemedColourPolicy(bad),ColourInputError);}
 const raw=JSON.parse(readFileSync(new URL("../01.tokens/06.colour/themes.json",import.meta.url),"utf8"));
 for(const mutate of[(v:any)=>{delete v.sets[0].desert},(v:any)=>{v.sets[0].desert.pop()},(v:any)=>{v.sets[0].desert[1]=v.sets[0].desert[0]},(v:any)=>{v.sets[0].desert[0].neutral="#FFFFFF"}]){const bad=structuredClone(raw);mutate(bad);assert.throws(()=>validateColourThemeSets(bad,colourCatalogue.directions),ColourInputError);}
 const runtime={schema:"kanbien.runtime-colour/v5",productId:"example",designId:"desert",recipe:r.id,recipeVersion:4,engineVersion:colourDesertEngineVersion,selection:{...input,theme:"desert"},policy:p};
 assert.equal(defineRuntimeColour(runtime).selection.theme,"desert");for(const patch of[{schema:"kanbien.runtime-colour/v4"},{engineVersion:colourThemeEngineVersion},{selection:{...input,theme:"unknown"}}])assert.throws(()=>defineRuntimeColour({...runtime,...patch}),ColourInputError);
 for(const direction of colourCatalogue.directions)for(const primary of["#000000","#FFFFFF","#808080","#F1A345"]as const)for(const secondary of[null,"#FF00FF"]as const){const result=resolveColourSelection(direction.direction,direction.direction+"--near-white",{primary,secondary,theme:"desert"});assert.equal(result.requested.primary,primary);assert.equal(result.requested.secondary,secondary);validateDesertSurfaces(Object.fromEntries(["page","section","raised"].map(k=>[k,result.surfacePalette[k as "page"].hex])));}
});
function policy(direction="historical",strategy="nearby-hue"){
 const d=colourCatalogue.directions.find(d=>d.direction===direction)!,r=d.recipes.find(r=>r.id===direction+"--"+strategy)!;
 assert.ok(isDirectionPolicy(r.policy)&&r.policy.schema==="kanbien.colour-policy/v4"&&d.themeSet);
 return compileColourThemePolicy(r.policy,d.themeSet);
}
test("first-pair themes cover all six relationships/presets without changing default roles or request routing",()=>{
 let cases=0;
 for(const d of colourCatalogue.directions.filter(d=>["historical","futuristic"].includes(d.direction)))for(const r of d.recipes.filter(r=>r.version===4&&!r.id.endsWith("--near-white"))){
  assert.ok(isDirectionPolicy(r.policy)&&r.policy.schema==="kanbien.colour-policy/v4");const p=compileColourThemePolicy(r.policy,d.themeSet!);
  for(const seed of[...colourCatalogue.presets.map(p=>p.hex),"#808080","#FFFFFF","#000000","#010203","#F1A345"]as const)for(const secondary of[null,"#FF00FF"]as const){
   const selection={...input,primary:seed,secondary},old=resolveColours(selection,r.policy),normal=resolveColours(selection,p),dark=resolveColours({...selection,theme:"dark"},p);
   assert.deepEqual(normal.roles,old.roles);assert.deepEqual(normal.families,old.families);assert.equal(old.engineVersion,"oklch-srgb-v4");assert.equal(dark.engineVersion,colourThemeEngineVersion);
   assert.equal(dark.requested.primary,seed);assert.equal(dark.requested.secondary,secondary);assert.equal(dark.resolved.theme,"dark");
   assert.equal(dark.mapping?.family.id,old.mapping?.family.id);assert.equal(dark.mapping?.composition,old.mapping?.composition);assert.equal(dark.mapping?.anchorFamily.id,old.mapping?.anchorFamily.id);
   assert.ok(contrastRatio("#FFFFFF",dark.roles["surface.page"])>=4.5);assert.notDeepEqual(dark.roles,old.roles);
   validateDarkSurfaces({page:dark.roles["surface.page"],section:dark.roles["surface.section"],raised:dark.roles["surface.raised"],banner:dark.roles["banner.background"]});
   assert.equal(dark.roles["surface.page"],dark.mapping!.family.surfaces.page);
   assert.equal(dark.roles["banner.background"],dark.mapping!.family.surfaces.banner);
   for(const name of["page","section","raised","banner"]as const){assert.equal(dark.surfacePalette[name].hex,dark.mapping!.family.surfaces[name]);assert.equal(dark.surfacePalette[name].source,"authored");}
   for(const pair of dark.pairs)assert.ok(pair.ratio>=pair.minimum);
   assert.deepEqual(dark,resolveColours({...selection,theme:"dark"},p));cases++;
  }
 }
 assert.equal(cases,408);
});
test("theme contracts reject missing variants, foreign routing, light dark-surfaces and unsupported legacy themes",()=>{
 const p=policy();
 for(const mutate of[(p:any)=>{delete p.themes.dark},(p:any)=>{p.themes.desert=p.themes.dark},(p:any)=>{p.themes.dark.direction="futuristic"},
  (p:any)=>{p.themes.dark.strategy="same-hue"},(p:any)=>{p.themes.dark.palettes[0].surfaces.page="#FFFFFF"},
  (p:any)=>{p.themes.dark.palettes[0].surfaces.page="#303030"},(p:any)=>{p.themes.dark.palettes[0].surfaces.banner="#102D48"},
  (p:any)=>{p.themes.dark.compositions[0].request="#010203"},(p:any)=>{p.extra="SENSITIVE_CANARY"}]){
  const bad=structuredClone(p);mutate(bad);assert.throws(()=>validateThemedColourPolicy(bad),e=>e instanceof ColourInputError&&!e.message.includes("SENSITIVE_CANARY"));
 }
 for(const theme of["dark","desert"])assert.throws(()=>resolveColours({...input,theme},p.themes.light),ColourInputError);
 assert.throws(()=>resolveColours({...input,theme:"desert"},p),ColourInputError);
 assert.deepEqual(availableColourThemes("historical","historical--nearby-hue"),["light","dark","desert"]);
 assert.deepEqual(availableColourThemes("neutral","neutral--same-hue"),["light","dark","desert"]);
 assert.deepEqual(availableColourThemes("historical","historical--quiet"),["light"]);
 assert.deepEqual(availableColourThemes("historical","historical--near-white"),["light","dark","desert"]);
 const root=new URL("../01.tokens/06.colour/themes.json",import.meta.url),raw=JSON.parse(readFileSync(root,"utf8"));
 for(const mutate of[(p:any)=>{p.sets.pop()},(p:any)=>{p.sets[0].families.pop()},(p:any)=>{p.sets[0].direction="unknown"},(p:any)=>{p.sets[0].families[0].primaryLightness=1},(p:any)=>{p.sets[0].families[0].extra=true}]){
  const bad=structuredClone(raw);mutate(bad);assert.throws(()=>validateColourThemeSets(bad,colourCatalogue.directions),ColourInputError);
 }
});
test("all19 directions and seven pairings cover all1596 Dark preset cases with listed, near-black source surfaces",()=>{
 let cases=0;assert.equal(colourCatalogue.directions.filter(d=>d.themeSet).length,19);
 for(const d of colourCatalogue.directions)for(const r of d.recipes.filter(r=>r.version===4)){
  assert.ok(isDirectionPolicy(r.policy)&&r.policy.schema==="kanbien.colour-policy/v4");const p=compileColourThemePolicy(r.policy,d.themeSet!);
  assert.deepEqual(availableColourThemes(d.direction,r.id),["light","dark","desert"]);
  for(const preset of colourCatalogue.presets){
   const result=resolveColours({...input,primary:preset.hex,theme:"dark"},p),treatment=d.themeSet!.families.find(f=>f.family===result.mapping!.anchorFamily.id)!;
   validateDarkSurfaces({page:result.roles["surface.page"],section:result.roles["surface.section"],raised:result.roles["surface.raised"],banner:result.roles["banner.background"]});
   assert.equal(result.mapping!.strategy,r.policy.strategy);assert.equal(result.requested.primary,preset.hex);assert.equal(result.resolved.theme,"dark");
   for(const name of["page","section","raised","banner"]as const){assert.equal(result.surfacePalette[name].hex,treatment.surfaces[name]);assert.equal(result.roles[name==="banner"?"banner.background":`surface.${name}` as const],treatment.surfaces[name]);}
   for(const pair of result.pairs)assert.ok(pair.ratio>=pair.minimum);cases++;
  }
 }
 assert.equal(cases,1596);
});
test("Near-white preserves strict raw light bounds and has only the explicit near-black themed counterpart",()=>{
 for(const d of colourCatalogue.directions){const p=policy(d.direction,"near-white");
  assert.equal(p.themes.light.strategy,"near-white");assert.equal(p.themes.dark.strategy,"contrasting-accent");
  const normal=resolveColours(input,p);assert.equal(normal.roles["surface.page"],"#FAFAFA");assert.equal(normal.mapping!.strategy,"near-white");
  for(const primary of["#808080","#FFFFFF","#000000","#FE3478"]as const)for(const secondary of[null,"#FF00FF"]as const){
   const result=resolveColours({...input,primary,secondary,theme:"dark"},p);assert.equal(result.mapping!.strategy,"near-white");assert.equal(result.requested.primary,primary);assert.equal(result.requested.secondary,secondary);validateDarkSurfaces(Object.fromEntries(Object.entries(result.surfacePalette).map(([k,s])=>[k,s.hex])));
  }
  assert.equal(defineRuntimeColour({schema:"kanbien.runtime-colour/v4",productId:"example",designId:"white",recipe:d.direction+"--near-white",recipeVersion:4,engineVersion:colourThemeEngineVersion,selection:{...input,theme:"dark"},policy:p}).selection.theme,"dark");
 }
 const p=policy("neutral","near-white");for(const strategy of["same-hue","nearby-hue","muted-accent","inverse-contrast"]){const bad=structuredClone(p);Object.assign(bad.themes.dark,{strategy});assert.throws(()=>validateThemedColourPolicy(bad),ColourInputError);}
 assert.throws(()=>resolveColours({...input,theme:"dark"},p.themes.light),ColourInputError);
});
test("theme runtime has explicit version/engine, remains detached and deeply frozen, and accepts a supported dark default",()=>{
 const p=policy(),raw={schema:"kanbien.runtime-colour/v4",productId:"example",designId:"history",recipe:"historical--nearby-hue",recipeVersion:4,engineVersion:colourThemeEngineVersion,selection:input,policy:p};
 const runtime=defineRuntimeColour(raw);assert.ok(Object.isFrozen((runtime.policy as ThemedColourPolicy).themes.dark.compositions[0]!.palette.surfaces));assert.equal(Object.isFrozen(p.themes.dark),false);
 for(const patch of[{schema:"kanbien.runtime-colour/v3"},{engineVersion:"oklch-srgb-v4"},{engineVersion:"oklch-srgb-v5"},{recipeVersion:5},{recipe:"futuristic--nearby-hue"},{selection:{...input,theme:"desert"}}])assert.throws(()=>defineRuntimeColour({...raw,...patch}),ColourInputError);
 assert.equal(defineRuntimeColour({...raw,selection:{...input,theme:"dark"}}).selection.theme,"dark");
});
