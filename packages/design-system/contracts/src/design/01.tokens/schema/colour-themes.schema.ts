import {colourRecord,hexColour,ColourInputError} from "./colour.schema.js";
import {validateDirectionColourPolicy,hueDistance,type CompositionColourPolicy} from "./direction-colour.schema.js";
import {contrastRatio,toOklch} from "../../02.resolvers/colour/convertColour.js";

export const darkSurfaceLimits={page:{lightness:.18,chroma:.015},section:{lightness:.22,chroma:.02},raised:{lightness:.26,chroma:.025},banner:{lightness:.23,chroma:.02}}as const;
/** Project definition of near-black, softly tinted large surfaces, after HEX rounding. */
export function validateDarkSurfaces(raw:unknown){
 const value=colourRecord(raw,["page","section","raised","banner"]);
 const surfaces={page:hexColour(value.page),section:hexColour(value.section),raised:hexColour(value.raised),banner:hexColour(value.banner)};
 for(const key of["page","section","raised","banner"]as const){const p=toOklch(surfaces[key]),limit=darkSurfaceLimits[key];if(p.l>limit.lightness||p.c>limit.chroma)throw new ColourInputError();}
 return surfaces;
}

export const desertSurfaceLimits={minimumLightness:.90,maximumLightness:1,minimumChroma:.01,maximumChroma:.06,minimumHue:60,maximumHue:100}as const;
/** Authored warm-light reading surfaces, not a universal definition of Desert. */
export function validateDesertSurfaces(raw:unknown){
 const value=colourRecord(raw,["page","section","raised"]);
 const surfaces={page:hexColour(value.page),section:hexColour(value.section),raised:hexColour(value.raised)};
 for(const hex of Object.values(surfaces)){const p=toOklch(hex),b=desertSurfaceLimits;
  if(p.l<b.minimumLightness||p.l>b.maximumLightness||p.c<b.minimumChroma||p.c>b.maximumChroma||p.h<b.minimumHue||p.h>b.maximumHue)throw new ColourInputError();
 }
 return surfaces;
}
export type ColourTheme="light"|"dark"|"desert";
export type ThemedColourPolicy =
 {readonly schema:"kanbien.colour-policy/v5";readonly themes:Readonly<Record<"light"|"dark",CompositionColourPolicy>>}|
 {readonly schema:"kanbien.colour-policy/v6";readonly themes:Readonly<Record<ColourTheme,CompositionColourPolicy>>};
/** Theme variants may change tone, not the direction, relationship or routing vocabulary. */
export function validateThemedColourPolicy(raw:unknown):ThemedColourPolicy {
 const root=colourRecord(raw,["schema","themes"]),desert=root.schema==="kanbien.colour-policy/v6",values=colourRecord(root.themes,desert?["light","dark","desert"]:["light","dark"]);
 if(root.schema!=="kanbien.colour-policy/v5"&&!desert)throw new ColourInputError();
 const light=validateDirectionColourPolicy(values.light),dark=validateDirectionColourPolicy(values.dark);
 if(light.schema!=="kanbien.colour-policy/v4"||dark.schema!=="kanbien.colour-policy/v4"||
  light.direction!==dark.direction||
  (light.strategy!==dark.strategy&&!(light.strategy==="near-white"&&dark.strategy==="contrasting-accent"))||
  light.defaultFamily!==dark.defaultFamily)throw new ColourInputError();
 const compare=(a:CompositionColourPolicy,b:CompositionColourPolicy)=>{
  for(const original of[...a.palettes,...a.compositions.map(c=>c.palette)]){
   const variant=[...b.palettes,...b.compositions.map(c=>c.palette)].find(p=>p.id===original.id);
   if(!variant||variant.label!==original.label)throw new ColourInputError();
   validateDarkSurfaces(variant.surfaces);
   for(const key of["primaryAnchors","secondaryAnchors","accentAnchors"]as const){
    if(original[key].length!==variant[key].length||original[key].some((hex,i)=>hueDistance(toOklch(hex).h,toOklch(variant[key][i]!).h)>1))throw new ColourInputError();
   }
   if(![variant.surfaces.page,variant.surfaces.section,variant.surfaces.raised].every(hex=>contrastRatio("#FFFFFF",hex)>=4.5)||
      variant.primaryAnchors.some(hex=>contrastRatio("#FFFFFF",hex)<4.5))throw new ColourInputError();
  }
  if(a.compositions.some(c=>!b.compositions.some(d=>d.family===c.family&&d.request===c.request&&d.palette.id===c.palette.id)))throw new ColourInputError();
 };
 compare(light,dark);
 if(desert){
  const warm=validateDirectionColourPolicy(values.desert);
  if(warm.schema!=="kanbien.colour-policy/v4"||warm.direction!==light.direction||warm.defaultFamily!==light.defaultFamily||
   warm.strategy!==(light.strategy==="near-white"?"contrasting-accent":light.strategy)||warm.palettes.length!==light.palettes.length||warm.compositions.length!==light.compositions.length)throw new ColourInputError();
  for(const original of[...light.palettes,...light.compositions.map(c=>c.palette)]){
   const variant=[...warm.palettes,...warm.compositions.map(c=>c.palette)].find(p=>p.id===original.id);
   if(!variant||variant.label!==original.label)throw new ColourInputError();
   validateDesertSurfaces({page:variant.surfaces.page,section:variant.surfaces.section,raised:variant.surfaces.raised});
   if(variant.neutral!==variant.surfaces.page||JSON.stringify(variant.primaryAnchors)!==JSON.stringify(original.primaryAnchors)||
    JSON.stringify(variant.secondaryAnchors)!==JSON.stringify(original.secondaryAnchors)||JSON.stringify(variant.accentAnchors)!==JSON.stringify(original.accentAnchors))throw new ColourInputError();
  }
  if(light.compositions.some(c=>!warm.compositions.some(d=>d.family===c.family&&d.request===c.request&&d.palette.id===c.palette.id)))throw new ColourInputError();
  return {schema:"kanbien.colour-policy/v6",themes:{light,dark,desert:warm}};
 }
 return {schema:"kanbien.colour-policy/v5",themes:{light,dark}};
}
