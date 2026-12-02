import test from"node:test";import assert from"node:assert/strict";import{readFileSync}from"node:fs";
import {selectDirectionPalette,resolveColours,validateColourPolicy,defineRuntimeColour,colourEngineVersion,hueDistance,toOklch,ColourInputError,isDirectionPolicy}from"../colour/index.js";
const read=(id:string)=>JSON.parse(readFileSync(new URL("../../design-catalogue/01.tokens/06.colour/directions/"+id+".json",import.meta.url),"utf8"));
const policy=(id:string,strategy="same-hue")=>{const source=read(id);return{schema:"kanbien.colour-policy/v4",direction:id,strategy,defaultFamily:source.defaultFamily,palettes:source.families.map((f:any)=>f.palette),compositions:source.compositions.map(({family,request,palette}:any)=>({family,request,palette}))};};
const input={primary:"#2563EB",secondary:null,theme:"light"};
test("v4 selects twelve approved compositions after nearest-family selection, including arbitrary requests and grey",()=>{
 for(const id of["historical","futuristic","minimalist"]){const p=policy(id);
  for(const c of p.compositions){const request={...input,primary:c.request},result=selectDirectionPalette(request,p);
   assert.equal(result.family.id,c.palette.id);assert.equal(result.anchorFamily.id,c.family);
   assert.deepEqual(selectDirectionPalette(request,{...p,palettes:[...p.palettes].reverse(),compositions:[...p.compositions].reverse()}),result);
   assert.ok(hueDistance(toOklch(result.resolved.primary).h,toOklch(result.anchorFamily.primaryAnchors[0]!).h)<=5);
  }
  for(const primary of["#123456","#FEA07E","#9DA123"]){const r=selectDirectionPalette({...input,primary},p);
   const distances=p.palettes.flatMap((f:any)=>f.primaryAnchors.map((hex:string)=>hueDistance(toOklch(primary).h,toOklch(hex).h)));
   assert.equal(r.hueDistance,Math.min(...distances));assert.ok(p.compositions.some((c:any)=>c.family===r.anchorFamily.id&&c.palette.id===r.family.id));
  }
  const grey=selectDirectionPalette({...input,primary:"#808080"},p);assert.equal(grey.family.id,p.defaultFamily);assert.equal(grey.composition,null);
 }
});
test("v4 rejects incomplete, off-family and out-of-hue compositions; runtime v3 detaches every candidate",()=>{
 const p=policy("historical");
 for(const patch of[{compositions:p.compositions.slice(1)},{compositions:[p.compositions[0],...p.compositions.slice(0,11)]},
  {compositions:p.compositions.map((c:any,i:number)=>i?c:{...c,family:"unregistered"})},
  {compositions:p.compositions.map((c:any,i:number)=>i?c:{...c,palette:{...c.palette,primaryAnchors:["#00FFFF"]}})}])assert.throws(()=>validateColourPolicy({...p,...patch}),ColourInputError);
 const raw={schema:"kanbien.runtime-colour/v3",productId:"sample",designId:"sample",recipe:"historical--same-hue",recipeVersion:4,engineVersion:colourEngineVersion,selection:input,policy:p};
 const runtime=defineRuntimeColour(raw);assert.ok(isDirectionPolicy(runtime.policy)&&runtime.policy.schema==="kanbien.colour-policy/v4");
 if(isDirectionPolicy(runtime.policy)&&runtime.policy.schema==="kanbien.colour-policy/v4"){
  assert.equal(runtime.policy.compositions.length,12);assert.ok(Object.isFrozen(runtime.policy.compositions[0]!.palette.surfaces));
 }
 assert.equal(Object.isFrozen(p.compositions[0].palette.surfaces),false);
 assert.throws(()=>defineRuntimeColour({...raw,schema:"kanbien.runtime-colour/v2"}),ColourInputError);
 assert.throws(()=>defineRuntimeColour({...raw,recipeVersion:3}),ColourInputError);
});
test("nearest hue selects accepted anchors, independent of source order; grey uses registered fallback",()=>{
 assert.equal(hueDistance(359,1),2);assert.equal(hueDistance(0,180),180);
 for(const direction of ["historical","futuristic"]){const p=policy(direction),result=selectDirectionPalette(input,p);
  const distances=p.palettes.flatMap((f:any)=>f.primaryAnchors.map((hex:string)=>hueDistance(toOklch(input.primary).h,toOklch(hex).h)));
  assert.equal(result.hueDistance,Math.min(...distances));assert.notEqual(result.resolved.primary,input.primary);
  assert.deepEqual(selectDirectionPalette(input,{...p,palettes:[...p.palettes].reverse()}),result);
  const grey=selectDirectionPalette({...input,primary:"#808080"},p);assert.equal(grey.family.id,p.defaultFamily);assert.equal(grey.hueDistance,null);
  const shared=[...p.palettes].sort((a:any,b:any)=>a.id<b.id?-1:1);const tie={...p,palettes:shared.map((f:any)=>({...f,primaryAnchors:[f.primaryAnchors[0],shared[0].primaryAnchors[0]]}))};
  assert.throws(()=>selectDirectionPalette(input,tie),ColourInputError);
 }
});
test("all57 accepted families are reachable for every treatment; explicit secondary cannot escape",()=>{
 const ids=JSON.parse(readFileSync(new URL("../../design-catalogue/01.tokens/06.colour/registry.json",import.meta.url),"utf8")).directions;let count=0;
 for(const id of ids)for(const strategy of ["same-hue","nearby-hue","contrasting-accent","muted-accent","high-contrast-accent","inverse-contrast"]){const p=policy(id,strategy);
  for(const family of p.palettes){const requested={...input,primary:family.primaryAnchors[0],secondary:"#FF00FF"},r=resolveColours(requested,p);
   assert.equal(r.mapping?.anchorFamily.id,family.id);assert.equal(r.requested.primary,requested.primary);assert.equal(r.resolved.primary,r.mapping?.family.primaryAnchors[0]);
   assert.ok(r.resolved.secondary);assert.ok([r.resolved.primary,...r.mapping!.family.secondaryAnchors].includes(r.resolved.secondary));
   for(const pair of r.pairs)assert.ok(pair.ratio>=pair.minimum);
   if(strategy==="inverse-contrast")assert.equal(r.roles["surface.page"],r.resolved.primary);count++;
  }
 }assert.equal(count,342);
});
test("opposite reference directions visibly differ in dominant surfaces and mapped identity for identical input",()=>{
 for(const [a,b]of[["historical","futuristic"],["serious","playful"],["horror","romantic"],["rural","urban"],["minimalist","maximalist"]]as const){
  const x=resolveColours(input,policy(a)),y=resolveColours(input,policy(b));assert.notEqual(x.roles["surface.page"],y.roles["surface.page"]);
  assert.notEqual(x.resolved.primary,y.resolved.primary);assert.ok(Math.abs(toOklch(x.roles["surface.page"]).l-toOklch(y.roles["surface.page"]).l)>.04||hueDistance(toOklch(x.roles["surface.page"]).h,toOklch(y.roles["surface.page"]).h)>20);
 }
});
test("closed contracts reject malformed palettes and runtime carries a detached frozen selected direction",()=>{
 const p=policy("historical");for(const patch of [{defaultFamily:"unknown"},{palettes:p.palettes.slice(1)},{surprise:true},{strategy:"unknown"}])assert.throws(()=>validateColourPolicy({...p,...patch}),ColourInputError);
 for(const patch of [{lightness:[1,0]},{surfaces:{...p.palettes[0].surfaces,raised:"#000000"}},{maximumChroma:Infinity},{primaryAnchors:["SENSITIVE_CANARY"]}])
  assert.throws(()=>validateColourPolicy({...p,palettes:[{...p.palettes[0],...patch},...p.palettes.slice(1)]}),e=>e instanceof ColourInputError&&!e.message.includes("SENSITIVE_CANARY"));
 const definition=defineRuntimeColour({schema:"kanbien.runtime-colour/v3",productId:"sample",designId:"sample",recipe:"historical--same-hue",recipeVersion:4,engineVersion:colourEngineVersion,selection:input,policy:p});
 assert.ok(isDirectionPolicy(definition.policy));if(isDirectionPolicy(definition.policy)){assert.equal(definition.policy.palettes.length,3);assert.ok(Object.isFrozen(definition.policy.palettes[0]!.surfaces));}
 const {compositions,...legacy}=p;
 assert.throws(()=>validateColourPolicy({...legacy,schema:"kanbien.colour-policy/v3"}),ColourInputError);
 assert.throws(()=>defineRuntimeColour({...definition,schema:"kanbien.runtime-colour/v1"}),ColourInputError);
 assert.throws(()=>defineRuntimeColour({...definition,recipe:"futuristic--same-hue"}),ColourInputError);
 assert.equal(p.palettes[0].surfaces.raised,read("historical").families[0].palette.surfaces.raised);
});
