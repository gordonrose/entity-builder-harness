import {colourRecord,hexColour,validateColourPolicy,validateDirectionPalette,validateNearWhiteSurfaces,ColourInputError,directionColourStrategies,isDirectionPolicy,type DirectionPalette,type ColourPolicy,type HexColour} from "@kanbien/design-system/colour";
import {artDirection} from "../generated/art-direction.js";
import type {ColourThemeSet} from "./colour-themes.schema.js";
export interface ColourRecipe {readonly id:string;readonly label:string;readonly version:number;readonly status:"proposed";readonly rationale:string;readonly policy:ColourPolicy}
export interface ColourReference {readonly id:string;readonly url:string;readonly label:string;readonly reviewedOn:string;readonly cues:string;readonly limits:string}
export interface PaletteSource {readonly palette:DirectionPalette;readonly references:readonly string[];readonly rationale:string}
export interface CompositionSource extends PaletteSource {readonly family:string;readonly request:HexColour}
export interface ColourDirection {readonly direction:string;readonly intent:string;readonly watchFor:string;readonly defaultFamily:string;readonly palettes:readonly PaletteSource[];readonly compositions:readonly CompositionSource[];readonly recipes:readonly ColourRecipe[];readonly themeSet?:ColourThemeSet}
export interface ColourCatalogue {readonly schema:"kanbien.colour-catalogue/v3";readonly references:readonly ColourReference[];readonly presets:readonly {readonly id:string;readonly label:string;readonly hex:HexColour}[];readonly directions:readonly ColourDirection[]}
const id=(v:unknown):string=>{if(typeof v!=="string"||v.length>80||!/^[a-z][a-z0-9-]*$/.test(v))throw new ColourInputError();return v;};
const text=(v:unknown):string=>{if(typeof v!=="string"||!v.trim()||v.length>1200||/[<>\x00-\x1f]/.test(v))throw new ColourInputError();return v;};
export function validateColourCatalogue(presets:unknown,registry:unknown,records:readonly unknown[],paletteRecords:readonly unknown[],referenceRecord:unknown):ColourCatalogue {
  const p=colourRecord(presets,["schema","presets"]),r=colourRecord(registry,["schema","directions"]);
  const expected=artDirection.references.map(ref=>ref.id);
  if(p.schema!=="kanbien.colour-presets/v1"||r.schema!=="kanbien.colour-registry/v1"||!Array.isArray(p.presets)||p.presets.length!==12||
    !Array.isArray(r.directions)||r.directions.length!==expected.length||new Set(r.directions).size!==expected.length||
    !r.directions.every(v=>expected.includes(v))||records.length!==expected.length||paletteRecords.length!==expected.length)throw new ColourInputError();
  const referenceRoot=colourRecord(referenceRecord,["schema","references"]);
  if(referenceRoot.schema!=="kanbien.colour-references/v1"||!Array.isArray(referenceRoot.references)||referenceRoot.references.length<1||referenceRoot.references.length>100)throw new ColourInputError();
  const references=referenceRoot.references.map(raw=>{
   const v=colourRecord(raw,["id","url","label","reviewedOn","cues","limits"]);let url:URL;try{url=new URL(String(v.url));}catch{throw new ColourInputError();}
   if(typeof v.url!=="string"||v.url.length>300||url.protocol!=="https:"||url.username||url.password||typeof v.reviewedOn!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(v.reviewedOn))throw new ColourInputError();
   return {id:id(v.id),url:v.url,label:text(v.label),reviewedOn:v.reviewedOn,cues:text(v.cues),limits:text(v.limits)};
  });
  if(new Set(references.map(v=>v.id)).size!==references.length)throw new ColourInputError();
  const resultPresets=p.presets.map(raw=>{const v=colourRecord(raw,["id","label","hex"]);return {id:id(v.id),label:text(v.label),hex:hexColour(v.hex)};});
  if(new Set(resultPresets.map(v=>v.id)).size!==12||new Set(resultPresets.map(v=>v.hex)).size!==12)throw new ColourInputError();
  const directionIds=r.directions;
  const directions=records.map((raw,index)=>{
    const v=colourRecord(raw,["direction","intent","watchFor","recipes"]);
    if(v.direction!==directionIds[index]||!Array.isArray(v.recipes)||v.recipes.length!==10)throw new ColourInputError();
    const familyRoot=colourRecord(paletteRecords[index],["schema","direction","defaultFamily","families","compositions"]);
    if(familyRoot.schema!=="kanbien.direction-palettes/v2"||familyRoot.direction!==v.direction||!Array.isArray(familyRoot.families)||familyRoot.families.length!==3||!Array.isArray(familyRoot.compositions)||familyRoot.compositions.length!==12)throw new ColourInputError();
    const source=(raw:unknown,composition=false)=>{const item=colourRecord(raw,["palette","references","rationale",...(composition?["family","request"]:[])]);
     if(!Array.isArray(item.references)||item.references.length<1||item.references.length>5||new Set(item.references).size!==item.references.length||!item.references.every(ref=>references.some(r=>r.id===ref)))throw new ColourInputError();
     return {palette:validateDirectionPalette(item.palette),references:item.references as string[],rationale:text(item.rationale)};
    };
    const palettes=familyRoot.families.map(raw=>source(raw));
    const compositions=familyRoot.compositions.map(raw=>{const item=raw as Record<string,unknown>;return {...source(raw,true),family:id(item.family),request:hexColour(item.request)};});
    for(const composition of compositions){
     const parent=palettes.find(p=>p.palette.id===composition.family)?.palette;
     if(!parent||composition.palette.neutral!==parent.neutral||
       (["page","section","raised"] as const).some(role=>composition.palette.surfaces[role]!==parent.surfaces[role]))throw new ColourInputError();
    }
    if(!resultPresets.every(p=>compositions.some(c=>c.request===p.hex)))throw new ColourInputError();
    const defaultFamily=id(familyRoot.defaultFamily);
    const recipes=v.recipes.map(raw=>{
      const recipe=colourRecord(raw,["id","label","version","status","rationale","policy"]);
      if(![1,4].includes(recipe.version as number)||recipe.status!=="proposed")throw new ColourInputError();
      const recipeId=id(recipe.id);if(!recipeId.startsWith(String(v.direction)+"--"))throw new ColourInputError();
      const nearWhite=recipeId===`${v.direction}--near-white`;
      const sourcePolicy=recipe.version===4?colourRecord(recipe.policy,["schema","direction","strategy",...(nearWhite?["surfaces"]:[])]):null;
      if(sourcePolicy&&(sourcePolicy.schema!=="kanbien.colour-policy/v4"||sourcePolicy.direction!==v.direction))throw new ColourInputError();
      if(nearWhite&&(!sourcePolicy||sourcePolicy.strategy!=="near-white"))throw new ColourInputError();
      const surfaces=nearWhite?validateNearWhiteSurfaces(sourcePolicy!.surfaces):null;
      const apply=(palette:DirectionPalette)=>surfaces?{...palette,neutral:surfaces.page,surfaces:{...palette.surfaces,...surfaces}}:palette;
      const policy=validateColourPolicy(sourcePolicy?{schema:sourcePolicy.schema,direction:sourcePolicy.direction,strategy:sourcePolicy.strategy,defaultFamily,palettes:palettes.map(v=>apply(v.palette)),compositions:compositions.map(({family,request,palette})=>({family,request,palette:apply(palette)}))}:recipe.policy);
      if(recipe.version!==(isDirectionPolicy(policy)?4:1) || (isDirectionPolicy(policy)
        ? recipeId!==`${v.direction}--${policy.strategy}`
        : !["quiet","tinted","contrast"].some(s=>recipeId===`${v.direction}--${s}`)))throw new ColourInputError();
      return {id:recipeId,label:text(recipe.label),version:recipe.version as number,status:"proposed" as const,rationale:text(recipe.rationale),policy};
    });
    if(new Set(recipes.map(v=>v.id)).size!==10||new Set(recipes.map(v=>JSON.stringify(v.policy))).size!==10||
      !directionColourStrategies.every(s=>recipes.some(r=>isDirectionPolicy(r.policy)&&r.policy.strategy===s)))throw new ColourInputError();
    return {direction:id(v.direction),intent:text(v.intent),watchFor:text(v.watchFor),defaultFamily,palettes,compositions,recipes};
  });
  return {schema:"kanbien.colour-catalogue/v3",references,presets:resultPresets,directions};
}
