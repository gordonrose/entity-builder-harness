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
type CataloguePairing=(typeof typographyCalibrations)[number]["pairings"][number];

const catalogueRoot=fileURLToPath(new URL("../",import.meta.url));
const safeId=(v:unknown):v is string=>typeof v==="string"&&v.length<=48&&/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(v);
const fail=(code:"registry.shape"|"registry.id"|"registry.source"|"calibration.reference")=>{throw new DesignConfigurationError(code,"product-design");};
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
 const resolved=registry.designs.map(entry=>{
  const path=resolve(root,entry.source);
  if(existsSync(path)){
   const confined=relative(realpathSync(root),realpathSync(path));
   if(confined.startsWith("..")||isAbsolute(confined))return fail("registry.source");
  }
  const source=readSource(path,"product-design.source");sourceTexts[entry.source]=JSON.stringify(source);
  const input=objectRecord(source,"product-design.source");exactKeys(input,["schema","recipe","layout","typography"],"product-design.source");
  if(input.schema!=="kanbien.product-design/v1"||typeof input.recipe!=="string")return fail("registry.shape");
  const selected=typographyCalibrations.flatMap<CataloguePairing>(anchor=>anchor.pairings).find(pair=>pair.id===input.recipe);
  if(!selected)return fail("calibration.reference");
  const calibration:Calibration={...selected,status:"proposed",alternatives:[]};
  const base=compileCalibrations([calibration],typographySources,presets,catalogue).compiled[0]!;
  const baseTokens=Object.fromEntries(Object.keys(typographyFields).map(key=>[key,base.values[key]!]));
  const overrides=typographyMap(input.typography,"product-design.typography");
  const typography=resolveTypography({...typographySources,overrides:{...baseTokens,...overrides}});
  validateTypographyCapabilities(typography.values,catalogue);
  // Semantic roles, not unused foundation choices, determine delivered families.
  for(const key of Object.keys(typographyFields))if(typography.values[key]!.$type==="fontFamily")fontIds.add(String(typography.values[key]!.$value));
  const layout=resolveDesign({...layoutSources,overrides:input.layout});
  return {...entry,recipe:input.recipe,variables:{...layout.variables,...typography.variables}};
 });
 const selectedFonts=catalogue.filter(font=>fontIds.has(font.id)&&font.delivery==="bundled");
 const assets=buildFontAssets(selectedFonts,families,catalogueRoot);
 const runtime=defineDesignRegistry({schema:"kanbien.runtime-design-registry/v1",productId:registry.productId,defaultDesign:registry.defaultDesign,
  designs:resolved.map(({id,label})=>({id,label}))});
 const manifest={schema:"kanbien.compiled-product-designs/v1",productId:registry.productId,
  sourceSha256:createHash("sha256").update(JSON.stringify({sources:sourceTexts,resolved,assets:assets.fontAssets})).digest("hex"),
  designs:resolved.map(({id,label,recipe})=>({id,label,recipe})),
  fonts:assets.fontAssets.map(font=>({id:font.id,package:font.package,version:font.version,licenseSha256:font.licenseSha256,
   faces:font.faces.map(face=>({file:face.file,sha256:face.sha256,style:face.style,minimumWeight:face.minimumWeight,maximumWeight:face.maximumWeight}))}))};
 const css="/* Generated selected product scopes. Edit product design sources. */\n"+resolved.map(design=>
  `[data-ds-product="${registry.productId}"][data-ds-design="${design.id}"] {\n`+Object.entries(design.variables).map(([k,v])=>`  ${k}: ${v};`).join("\n")+"\n}\n").join("\n");
 return {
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
   try{writeFileSync(temporary,artifacts[name as keyof typeof artifacts],{flag:"wx"});created=true;renameSync(temporary,file);}
   catch{if(created&&existsSync(temporary))unlinkSync(temporary);throw new DesignConfigurationError("output.write-failed","product-design.generated");}
  }
 }
 return {changed,outputs:Object.keys(artifacts)};
}
export const productDesignFieldGuide={
 registry:"kanbien.product-design-registry/v1; productId, registered defaultDesign and 1..32 unique labelled designs.",
 source:"Exactly designs/<validated-id>.json, confined beneath the product design root.",
 design:"kanbien.product-design/v1 with a registered recipe plus explicit layout and typography override maps; unknown fields reject.",
 output:"Generated registry/CSS/font notices/manifest; edit source, select check or explicit write; no assessment catalogue enters browser output.",
} as const;
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [root,flag]=process.argv.slice(2);if(!root||![undefined,"--check","--write"].includes(flag)||process.argv.length>4)throw new DesignConfigurationError("command.arguments","product-design.command");
 try{console.log(JSON.stringify(buildProductDesigns(root,flag==="--write"?"write":"check")));}
 catch(error){if(error instanceof DesignConfigurationError){console.error(error.message);process.exitCode=1;}else throw error;}
}
