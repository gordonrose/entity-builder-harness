import {createHash} from "node:crypto";
import {readFileSync,writeFileSync,mkdirSync,renameSync,unlinkSync,existsSync,realpathSync} from "node:fs";
import {resolve,relative,isAbsolute} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {defineDesignRegistry} from "@kanbien/design-system";
import {DesignConfigurationError,objectRecord,exactKeys,resolveDesign,resolveTypography,typographyFields,typographyMap} from "@kanbien/design-system/compiler";
import {readSource} from "./readSource.js";
import {validateFontCatalogue,validateTypographyCapabilities} from "../01.tokens/schema/font-catalogue.schema.js";
import {validateTypographyPresets} from "../01.tokens/schema/typography-presets.schema.js";
import {compileCalibrations} from "./compileCalibrations.js";
import {buildFontAssets} from "./buildFontAssets.js";
import {typographyCalibrations} from "../01.tokens/generated/typography-calibrations.js";
import type {Calibration} from "../01.tokens/schema/calibration.schema.js";
import {colourRecord,resolveColours,defineRuntimeColour,ColourInputError,isDirectionPolicy,type RuntimeColourDefinition,type RuntimeColourwayDefinition,defineRuntimeColourway,resolveColourway,colourwayEngineVersion} from "@kanbien/design-system/colour";
import {colourCatalogue} from "../01.tokens/generated/colour-recipes.js";
import {compileColourThemePolicy} from "../01.tokens/schema/colour-themes.schema.js";
import {colourwaySource} from "./buildColourways.js";
import {regionTemplateSource} from "./buildRegionTemplates.js";
import {selectRegionTemplate} from "../01.tokens/schema/region-templates.schema.js";
import {shellTemplateSource} from "./buildShellTemplates.js";
import {defineRuntimePageLayout,pageLayoutVariables} from "@kanbien/design-system";
import {layoutProfileSource} from "./buildLayoutProfiles.js";
import {selectLayoutTreatment} from "../layouts/profile.js";
import {selectShellTemplate} from "../01.tokens/schema/shell-templates.schema.js";
type CataloguePairing=(typeof typographyCalibrations)[number]["pairings"][number];

const catalogueRoot=fileURLToPath(new URL("../",import.meta.url));
const safeId=(v:unknown):v is string=>typeof v==="string"&&v.length<=48&&/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(v);
const fail=(code:"registry.shape"|"registry.id"|"registry.source"|"calibration.reference"|"colour.reference")=>{throw new DesignConfigurationError(code,"product-design");};
export interface ProductDesignSource {readonly id:string;readonly label:string;readonly source:string}
export interface ProductDesignRegistry {readonly schema:"kanbien.product-design-registry/v1";readonly productId:string;readonly defaultDesign:string;readonly designs:readonly ProductDesignSource[]}
export function validateProductDesignRegistry(raw:unknown):ProductDesignRegistry {
 const root=objectRecord(raw,"product-design");exactKeys(root,["schema","productId","defaultDesign","designs"],"product-design");
 if(root.schema!=="kanbien.product-design-registry/v1"||!safeId(root.productId)||!safeId(root.defaultDesign)||!Array.isArray(root.designs)||root.designs.length<1||root.designs.length>32)return fail("registry.shape");
 const seen=new Set<string>();const designs=root.designs.map(value=>{
  const item=objectRecord(value,"product-design.entry");exactKeys(item,["id","label","source"],"product-design.entry");
  if(!safeId(item.id)||seen.has(item.id))return fail("registry.id");seen.add(item.id);
  if(typeof item.label!=="string"||!item.label||item.label.trim()!==item.label||item.label.length>80||/[<>\x00-\x1f]/.test(item.label))return fail("registry.shape");
  if(item.source!==`designs/${item.id}.json`)return fail("registry.source");
  return {id:item.id,label:item.label,source:item.source as string};
 });
 if(!seen.has(root.defaultDesign))return fail("registry.shape");
 return {schema:"kanbien.product-design-registry/v1",productId:root.productId,defaultDesign:root.defaultDesign,designs};
}

/** Build-time only: select recipes, resolve shared contracts and verify selected native font assets. */
export function productDesignArtifacts(productDesignRoot:string) {
 const root=resolve(productDesignRoot),rawRegistry=readSource(resolve(root,"registry.json"),"product-design.registry");
 const registry=validateProductDesignRegistry(rawRegistry),tokens=resolve(catalogueRoot,"01.tokens");
 const read=(path:string)=>readSource(resolve(tokens,path),"catalogue.design-input");
 const families=read("01.foundation/font-families.json"),catalogue=validateFontCatalogue(read("01.foundation/font-catalogue.json"),families);
 const presets=validateTypographyPresets(read("01.foundation/typography-presets.json"));
 const typographySources={families,foundation:read("01.foundation/typography.tokens.json"),semantic:read("02.semantic/typography.tokens.json"),overrides:{}};
 const layoutSources={foundation:read("01.foundation/core.tokens.json"),semantic:read("02.semantic/layout.tokens.json"),builder:read("03.builder/page-container.tokens.json")};
 const sourceTexts:Record<string,string>={"registry.json":JSON.stringify(rawRegistry)};
 const fontIds=new Set<string>();
 let pageProfiles:ReturnType<typeof layoutProfileSource>|undefined;
 const resolved=registry.designs.map(entry=>{
  const path=resolve(root,entry.source);
  if(existsSync(path)){
   const confined=relative(realpathSync(root),realpathSync(path));
   if(confined.startsWith("..")||isAbsolute(confined))return fail("registry.source");
  }
  const source=readSource(path,"product-design.source");sourceTexts[entry.source]=JSON.stringify(source);
  const input=objectRecord(source,"product-design.source");
  const v8=input.schema==="kanbien.product-design/v8",v7=v8||input.schema==="kanbien.product-design/v7",v6=v7||input.schema==="kanbien.product-design/v6",v5=v6||input.schema==="kanbien.product-design/v5",v4=v5||input.schema==="kanbien.product-design/v4",v3=v4||input.schema==="kanbien.product-design/v3",v2=v3||input.schema==="kanbien.product-design/v2";
  exactKeys(input,v2?["schema","typographyRecipe","layout","typography","colour",...(v3?["themes"]:[]),...(v5?["regions"]:[]),...(v6?["shells"]:[]),...(v7?["layoutTreatment"]:[])]:["schema","recipe","layout","typography"],"product-design.source");
  let pageSelection:ReturnType<typeof selectLayoutTreatment>|undefined;
  if(v7){try{pageProfiles??=layoutProfileSource();pageSelection=selectLayoutTreatment(pageProfiles,input.layoutTreatment);if(Object.keys(objectRecord(input.layout,"product-design.layout")).length)throw Error();}catch{throw new DesignConfigurationError("layout.profile","product-design.layoutTreatment");}}
  let shellSelections:Record<string,ReturnType<typeof selectShellTemplate>>|undefined;
  if(v6){
   const values=objectRecord(input.shells,"product-design.shells");
   if((!v7&&Object.keys(values).length<1)||Object.keys(values).length>16||Object.keys(values).some(k=>!safeId(k)))throw new DesignConfigurationError("shell.invalid","product-design.shells");
   const templates=shellTemplateSource();shellSelections=Object.fromEntries(Object.entries(values).map(([role,value])=>[role,selectShellTemplate(templates,value)]));
  }
  let regionSelections:Record<string,ReturnType<typeof selectRegionTemplate>>|undefined;
  if(v5){
   const values=objectRecord(input.regions,"product-design.regions");
   if(Object.keys(values).length<1||Object.keys(values).length>32||Object.keys(values).some(k=>!safeId(k)))throw new DesignConfigurationError("region.invalid","product-design.regions");
   const templates=regionTemplateSource();regionSelections=Object.fromEntries(Object.entries(values).map(([role,value])=>[role,selectRegionTemplate(templates,value)]));
  }
  const typographyRecipe=v2?input.typographyRecipe:input.recipe;
  if((!v2&&input.schema!=="kanbien.product-design/v1")||typeof typographyRecipe!=="string")return fail("registry.shape");
  let colours:ReturnType<typeof resolveColours>|ReturnType<typeof resolveColourway>|undefined,colourMetadata:unknown=null,runtimeColour:RuntimeColourDefinition|RuntimeColourwayDefinition|undefined,authoredDirection:string|undefined;
  if(v8){try{
    const colour=colourRecord(input.colour,["recipe","version","theme"]),selected=colourwaySource().find(c=>c.colourway.id===colour.recipe);
    if(!selected||colour.version!==1)return fail("colour.reference");
    const themes=objectRecord(input.themes,"product-design.themes");exactKeys(themes,["supported","default"],"product-design.themes");
    if(!Array.isArray(themes.supported)||themes.supported.length!==3||new Set(themes.supported).size!==3||!["light","dark","desert"].every(t=>(themes.supported as unknown[]).includes(t))||!themes.supported.includes(themes.default)||colour.theme!==themes.default)return fail("colour.reference");
    runtimeColour=defineRuntimeColourway({schema:"kanbien.runtime-colourway/v1",productId:registry.productId,designId:entry.id,recipe:colour.recipe,recipeVersion:1,engineVersion:colourwayEngineVersion,selection:{theme:colour.theme},colourway:selected.colourway});
    colours=resolveColourway(colour.theme,selected.colourway);authoredDirection=selected.colourway.direction;
    colourMetadata={recipe:colour.recipe,version:1,engineVersion:colourwayEngineVersion,themes:input.themes,theme:colour.theme,direction:authoredDirection,roles:colours.roles,pairs:colours.pairs};
   }catch(error){if(error instanceof ColourInputError)return fail("colour.reference");throw error;}}
  else if(v2){try{
    const colour=colourRecord(input.colour,["recipe","version","primary","secondary","theme"]);
    const recipe=colourCatalogue.directions.flatMap(d=>d.recipes).find(r=>r.id===colour.recipe);
    if(!recipe||recipe.version!==colour.version)return fail("colour.reference");
    let policy=recipe.policy;
    if(v3){
     const themes=objectRecord(input.themes,"product-design.themes");exactKeys(themes,["supported","default"],"product-design.themes");
     const expected=v4?["light","dark","desert"]:["light","dark"];
     if(!Array.isArray(themes.supported)||themes.supported.length!==expected.length||new Set(themes.supported).size!==expected.length||!expected.every(t=>(themes.supported as unknown[]).includes(t))||!themes.supported.includes(themes.default)||colour.theme!==themes.default)return fail("colour.reference");
     const direction=colourCatalogue.directions.find(d=>d.recipes.some(r=>r.id===recipe.id));
     if(!direction?.themeSet||!("schema"in policy)||policy.schema!=="kanbien.colour-policy/v4")return fail("colour.reference");
     policy=compileColourThemePolicy(policy,direction.themeSet,v4);
     for(const theme of themes.supported)resolveColours({primary:colour.primary,secondary:colour.secondary,theme},policy);
    }else if(colour.theme!=="light")return fail("colour.reference");
    colours=resolveColours({primary:colour.primary,secondary:colour.secondary,theme:colour.theme},policy);
    runtimeColour=defineRuntimeColour({schema:v4?"kanbien.runtime-colour/v5":v3?"kanbien.runtime-colour/v4":isDirectionPolicy(colours.policy)?(colours.policy.schema==="kanbien.colour-policy/v4"?"kanbien.runtime-colour/v3":"kanbien.runtime-colour/v2"):"kanbien.runtime-colour/v1",productId:registry.productId,designId:entry.id,
      recipe:recipe.id,recipeVersion:recipe.version,engineVersion:colours.engineVersion,selection:colours.selection,policy:colours.policy});
    colourMetadata={recipe:recipe.id,version:recipe.version,engineVersion:colours.engineVersion,...(v3?{themes:input.themes}:{}),...colours.selection,requested:colours.requested,resolved:colours.resolved,
      mapping:colours.mapping?{family:colours.mapping.family.id,anchorFamily:colours.mapping.anchorFamily.id,composition:colours.mapping.composition,direction:colours.mapping.direction,hueDistance:colours.mapping.hueDistance,usedGreyFallback:colours.mapping.usedGreyFallback}:null,
      adjustments:colours.adjustments,pairs:colours.pairs};
   }catch(error){if(error instanceof ColourInputError)return fail("colour.reference");throw error;}}
  const selected=typographyCalibrations.flatMap<CataloguePairing>(anchor=>anchor.pairings).find(pair=>pair.id===typographyRecipe);
  if(!selected)return fail("calibration.reference");
  if(pageSelection){
   const anchor=typographyCalibrations.find(d=>d.pairings.some(p=>p.id===typographyRecipe)),colour=objectRecord(input.colour,"product-design.colour");
   const colourDirection=colourCatalogue.directions.find(d=>d.recipes.some(r=>r.id===colour.recipe));
   if(anchor?.id!==pageSelection.direction||(authoredDirection??colourDirection?.direction)!==pageSelection.direction)throw new DesignConfigurationError("layout.profile","product-design.direction");
  }
  const calibration:Calibration={...selected,status:"proposed",alternatives:[]};
  const base=compileCalibrations([calibration],typographySources,presets,catalogue).compiled[0]!;
  const baseTokens=Object.fromEntries(Object.keys(typographyFields).map(key=>[key,base.values[key]!]));
  const overrides=typographyMap(input.typography,"product-design.typography");
  const typography=resolveTypography({...typographySources,overrides:{...baseTokens,...overrides}});
  validateTypographyCapabilities(typography.values,catalogue);
  // Semantic roles, not unused foundation choices, determine delivered families.
  for(const key of Object.keys(typographyFields))if(typography.values[key]!.$type==="fontFamily")fontIds.add(String(typography.values[key]!.$value));
  const p=pageSelection?.policy;
  const layoutOverrides=p?Object.fromEntries(Object.entries({"layout.page.gutter":p.gutter,"layout.grid.column-gap":p.columnGap,"layout.grid.row-gap":p.rowGap,"layout.container.reading-max":p.readingMax,"layout.container.wide-max":p.wideMax}).map(([key,value])=>[key,{$type:"dimension",$value:value}])):input.layout;
  const layout=resolveDesign({...layoutSources,overrides:layoutOverrides});
  const runtimePageLayout=p?defineRuntimePageLayout({schema:"kanbien.runtime-page-layout/v1",productId:registry.productId,designId:entry.id,direction:pageSelection!.direction,variant:pageSelection!.variant,policy:p}):undefined;
  return {...entry,recipe:typographyRecipe,colour:colourMetadata,runtimeColour,regionSelections,shellSelections,pageSelection,runtimePageLayout,
   shells:shellSelections?Object.fromEntries(Object.entries(shellSelections).map(([role,value])=>[role,value.policy])):undefined,
   regions:regionSelections?Object.fromEntries(Object.entries(regionSelections).map(([role,value])=>[role,value.policy])):undefined,
   variables:{...layout.variables,...typography.variables,...colours?.variables,...(p?pageLayoutVariables(p):{})}};
 });
 const selectedFonts=catalogue.filter(font=>fontIds.has(font.id)&&font.delivery==="bundled");
 const assets=buildFontAssets(selectedFonts,families,catalogueRoot);
 const hasColourways=resolved.some(d=>d.runtimeColour?.schema==="kanbien.runtime-colourway/v1");
 const hasPages=resolved.some(d=>d.runtimePageLayout);
 const hasShells=resolved.some(d=>d.shells),hasRegions=hasShells||resolved.some(d=>d.regions);
 const runtime=defineDesignRegistry({schema:hasShells?"kanbien.runtime-design-registry/v3":hasRegions?"kanbien.runtime-design-registry/v2":"kanbien.runtime-design-registry/v1",productId:registry.productId,defaultDesign:registry.defaultDesign,
  designs:resolved.map(({id,label,regions,shells})=>({id,label,...(hasRegions?{regions:regions??{}}:{}),...(hasShells?{shells:shells??{}}:{})}))});
 const manifest={schema:hasColourways?"kanbien.compiled-product-designs/v5":hasPages?"kanbien.compiled-product-designs/v4":hasShells?"kanbien.compiled-product-designs/v3":"kanbien.compiled-product-designs/v2",productId:registry.productId,
  sourceSha256:createHash("sha256").update(JSON.stringify({sources:sourceTexts,resolved,assets:assets.fontAssets})).digest("hex"),
  designs:resolved.map(({id,label,recipe,colour,regionSelections,shellSelections,pageSelection})=>({id,label,recipe,colour,...(regionSelections?{regions:regionSelections}:{}),...(shellSelections?{shells:shellSelections}:{}),...(pageSelection?{layoutTreatment:{direction:pageSelection.direction,variant:pageSelection.variant}}:{})})),
  fonts:assets.fontAssets.map(font=>({id:font.id,package:font.package,version:font.version,licenseSha256:font.licenseSha256,
   faces:font.faces.map(face=>({file:face.file,sha256:face.sha256,style:face.style,minimumWeight:face.minimumWeight,maximumWeight:face.maximumWeight}))}))};
 const css="/* Generated selected product scopes. Edit product design sources. */\n"+resolved.map(design=>
  `[data-ds-product="${registry.productId}"][data-ds-design="${design.id}"] {\n`+Object.entries(design.variables).map(([k,v])=>`  ${k}: ${v};`).join("\n")+"\n}\n").join("\n");
 return {
  ...(hasPages?{"layouts.ts":'// Generated selected page layout policies. No catalogue data.\nimport {defineRuntimePageLayout} from "@kanbien/design-system";\nexport const layoutDefinitions = '+JSON.stringify(resolved.flatMap(d=>d.runtimePageLayout?[d.runtimePageLayout]:[]),null,2)+'.map(defineRuntimePageLayout);\n'}:{}),
  "colours.ts":hasColourways?'// Generated selected runtime colour definitions; no authoring catalogue.\nimport {defineRuntimeColour,defineRuntimeColourway} from "@kanbien/design-system/colour";\nexport const colourDefinitions = '+JSON.stringify(resolved.flatMap(d=>d.runtimeColour?[d.runtimeColour]:[]),null,2)+'.map(value=>value.schema==="kanbien.runtime-colourway/v1"?defineRuntimeColourway(value):defineRuntimeColour(value));\n':'// Generated selected runtime policies only; no authoring catalogue.\nimport {defineRuntimeColour} from "@kanbien/design-system/colour";\nexport const colourDefinitions = '+JSON.stringify(resolved.flatMap(d=>d.runtimeColour?[d.runtimeColour]:[]),null,2)+'.map(defineRuntimeColour);\n',
  "registry.ts":'// Generated product selection only; no catalogue runtime dependency.\nimport {defineDesignRegistry} from "@kanbien/design-system";\nexport const designRegistry=defineDesignRegistry('+JSON.stringify(runtime,null,2)+' as const);\n',
  "tokens.css":css,"fonts.css":assets.css,"font-licenses.txt":assets.licenses,"manifest.json":JSON.stringify(manifest,null,2)+"\n",
 } as const;
}
/** Validate every result before writes. Check is the default and never creates directories. */
export function buildProductDesigns(root:string,mode:"check"|"write"="check") {
 if(mode!=="check"&&mode!=="write")throw new DesignConfigurationError("command.arguments","product-design.command");
 const artifacts=productDesignArtifacts(root),output=resolve(root,"generated");const changed:string[]=[];
 if(existsSync(output)){
  const confined=relative(realpathSync(root),realpathSync(output));
  if(confined.startsWith("..")||isAbsolute(confined))return fail("registry.source");
 }
 for(const [name,text]of Object.entries(artifacts)){
  const file=resolve(output,name);if(existsSync(file)&&readFileSync(file,"utf8")===text)continue;
  changed.push(name);if(mode==="check")continue;
 }
 if(mode==="check"&&changed.length)throw new DesignConfigurationError("output.stale","product-design.generated");
 if(mode==="write"){
  mkdirSync(output,{recursive:true});
  for(const name of changed){const file=resolve(output,name),temporary=file+".tmp";let created=false;
   try{writeFileSync(temporary,artifacts[name as keyof typeof artifacts]!,{flag:"wx"});created=true;renameSync(temporary,file);}
   catch{if(created&&existsSync(temporary))unlinkSync(temporary);throw new DesignConfigurationError("output.write-failed","product-design.generated");}
  }
 }
 return {changed,outputs:Object.keys(artifacts)};
}
export const productDesignFieldGuide={
 registry:"kanbien.product-design-registry/v1; productId, registered defaultDesign and 1..32 unique labelled designs.",
 source:"Exactly designs/<validated-id>.json, confined beneath the product design root.",
 design:"v1 remains colourless; v2 selects default-only colour; v3 declares light/dark; v4 declares light/dark/desert; v5 adds regions; v6 adds registered shells; v7 adds direction-aligned layoutTreatment, allows empty unused shells and rejects raw layout overrides. v8 selects a complete authored colourway with colour:{recipe,version,theme}, no seed fields. Earlier versions remain closed. Unknown fields reject.",
 output:"Generated registry/CSS/font notices/manifest; edit source, select check or explicit write; no assessment catalogue enters browser output.",
} as const;
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [root,flag]=process.argv.slice(2);if(!root||![undefined,"--check","--write"].includes(flag)||process.argv.length>4)throw new DesignConfigurationError("command.arguments","product-design.command");
 try{console.log(JSON.stringify(buildProductDesigns(root,flag==="--write"?"write":"check")));}
 catch(error){if(error instanceof DesignConfigurationError){console.error(error.message);process.exitCode=1;}else throw error;}
}
