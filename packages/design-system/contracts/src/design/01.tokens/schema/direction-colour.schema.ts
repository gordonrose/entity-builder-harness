import {ColourInputError,colourRecord,hexColour} from "./colour.schema.js";
import {colourStrategies,directionColourStrategies,type ColourStrategy,type DirectionColourStrategy} from "./colour-strategies.js";
export {directionColourStrategies,type DirectionColourStrategy} from "./colour-strategies.js";
import type {HexColour} from "../colour-roles.js";
import {contrastRatio,toOklch} from "../../02.resolvers/colour/convertColour.js";

export const nearWhiteSurfaceLimits={minimumLightness:.96,maximumChroma:.01} as const;
export function validateNearWhiteSurfaces(raw:unknown){
 const value=colourRecord(raw,["page","section","raised"]);
 const surfaces={page:hexColour(value.page),section:hexColour(value.section),raised:hexColour(value.raised)};
 for(const hex of Object.values(surfaces)){const p=toOklch(hex);if(p.l<nearWhiteSurfaceLimits.minimumLightness||p.c>nearWhiteSurfaceLimits.maximumChroma)throw new ColourInputError();}
 return surfaces;
}

export interface DirectionPalette {
 readonly id:string;readonly label:string;
 readonly primaryAnchors:readonly HexColour[];readonly secondaryAnchors:readonly HexColour[];readonly accentAnchors:readonly HexColour[];
 readonly neutral:HexColour;readonly surfaces:{readonly page:HexColour;readonly section:HexColour;readonly raised:HexColour;readonly banner:HexColour};
 readonly lightness:readonly number[];readonly maximumChroma:number;readonly highlightChroma:number;readonly shadowChroma:number;
}
export interface LegacyDirectionColourPolicy {
 readonly schema:"kanbien.colour-policy/v3";readonly direction:string;readonly strategy:ColourStrategy;
 readonly defaultFamily:string;readonly palettes:readonly DirectionPalette[];
}
export interface DirectionComposition {readonly family:string;readonly request:HexColour;readonly palette:DirectionPalette}
export interface CompositionColourPolicy {
 readonly schema:"kanbien.colour-policy/v4";readonly direction:string;readonly strategy:DirectionColourStrategy;
 readonly defaultFamily:string;readonly palettes:readonly DirectionPalette[];readonly compositions:readonly DirectionComposition[];
}
export type DirectionColourPolicy=LegacyDirectionColourPolicy|CompositionColourPolicy;
export const hueDistance=(a:number,b:number)=>Math.min(Math.abs(a-b)%360,360-Math.abs(a-b)%360);
export function colourId(raw:unknown):string {
 if(typeof raw!=="string"||raw.length>80||!/^[a-z][a-z0-9-]*$/.test(raw))throw new ColourInputError();return raw;
}
export function colourText(raw:unknown):string {
 if(typeof raw!=="string"||!raw.trim()||raw.length>1200||/[<>\x00-\x1f]/.test(raw))throw new ColourInputError();return raw;
}
export function validateDirectionPalette(raw:unknown):DirectionPalette {
 const p=colourRecord(raw,["id","label","primaryAnchors","secondaryAnchors","accentAnchors","neutral","surfaces","lightness","maximumChroma","highlightChroma","shadowChroma"]);
 const anchors=(value:unknown):HexColour[]=>{
  if(!Array.isArray(value)||value.length<1||value.length>4)throw new ColourInputError();const result=value.map(hexColour);
  if(new Set(result).size!==result.length||result.some(hex=>toOklch(hex).c<.015))throw new ColourInputError();return result;
 };
 const primaryAnchors=anchors(p.primaryAnchors),secondaryAnchors=anchors(p.secondaryAnchors),accentAnchors=anchors(p.accentAnchors);
 const s=colourRecord(p.surfaces,["page","section","raised","banner"]);
 const surfaces={page:hexColour(s.page),section:hexColour(s.section),raised:hexColour(s.raised),banner:hexColour(s.banner)};
 if(!["#FFFFFF","#000000"].some(fg=>[surfaces.page,surfaces.section,surfaces.raised].every(bg=>contrastRatio(fg,bg)>=4.5)))throw new ColourInputError();
 if(!Array.isArray(p.lightness)||p.lightness.length!==11||p.lightness.some((n,i,a)=>typeof n!=="number"||!Number.isFinite(n)||n<.05||n>.995||(i>0&&n>=a[i-1])))throw new ColourInputError();
 for(const [key,min,max]of [["maximumChroma",.03,.35],["highlightChroma",.05,1],["shadowChroma",.1,1]]as const){const n=p[key];if(typeof n!=="number"||!Number.isFinite(n)||n<min||n>max)throw new ColourInputError();}
 if([...primaryAnchors,...secondaryAnchors,...accentAnchors].some(hex=>toOklch(hex).c>(p.maximumChroma as number)+.001))throw new ColourInputError();
 for(const primary of primaryAnchors){
  if(!secondaryAnchors.some(h=>hueDistance(toOklch(primary).h,toOklch(h).h)<=60)||!accentAnchors.some(h=>hueDistance(toOklch(primary).h,toOklch(h).h)>=80))throw new ColourInputError();
 }
 return {id:colourId(p.id),label:colourText(p.label),primaryAnchors,secondaryAnchors,accentAnchors,neutral:hexColour(p.neutral),surfaces,
  lightness:[...p.lightness],maximumChroma:p.maximumChroma as number,highlightChroma:p.highlightChroma as number,shadowChroma:p.shadowChroma as number};
}
export function validateDirectionColourPolicy(raw:unknown):DirectionColourPolicy {
 const composition=typeof raw==="object"&&raw!==null&&"schema"in raw&&raw.schema==="kanbien.colour-policy/v4";
 const p=colourRecord(raw,["schema","direction","strategy","defaultFamily","palettes",...(composition?["compositions"]:[])]);
 if(!["kanbien.colour-policy/v3","kanbien.colour-policy/v4"].includes(String(p.schema))||!(composition?directionColourStrategies:colourStrategies).includes(p.strategy as ColourStrategy)||!Array.isArray(p.palettes)||p.palettes.length!==3)throw new ColourInputError();
 const palettes=p.palettes.map(validateDirectionPalette),defaultFamily=colourId(p.defaultFamily),direction=colourId(p.direction);
 if(new Set(palettes.map(v=>v.id)).size!==3||!palettes.some(v=>v.id===defaultFamily)||!palettes.every(v=>v.id.startsWith(direction+"-")))throw new ColourInputError();
 const anchors=palettes.flatMap(v=>v.primaryAnchors);if(new Set(anchors).size!==anchors.length)throw new ColourInputError();
 const base={direction,strategy:p.strategy as DirectionColourStrategy,defaultFamily,palettes};
 if(!composition)return {schema:"kanbien.colour-policy/v3",...base,strategy:p.strategy as ColourStrategy};
 if(!Array.isArray(p.compositions)||p.compositions.length!==12)throw new ColourInputError();
 const compositions=p.compositions.map(raw=>{
  const c=colourRecord(raw,["family","request","palette"]),family=colourId(c.family),request=hexColour(c.request),palette=validateDirectionPalette(c.palette);
  const parent=palettes.find(f=>f.id===family),h=toOklch(request).h;
  if(!parent||toOklch(request).c<.015||!palette.id.startsWith(family+"-")||palette.primaryAnchors.length!==1)throw new ColourInputError();
  const distance=(f:DirectionPalette)=>Math.min(...f.primaryAnchors.map(hex=>hueDistance(h,toOklch(hex).h)));
  const closest=[...palettes].sort((a,b)=>distance(a)-distance(b)||(a.id<b.id?-1:a.id>b.id?1:0))[0]!;
  if(closest.id!==family||!parent.primaryAnchors.some(hex=>hueDistance(toOklch(hex).h,toOklch(palette.primaryAnchors[0]!).h)<=5))throw new ColourInputError();
  return {family,request,palette};
 });
 if(new Set(compositions.map(c=>c.request)).size!==12||new Set(compositions.map(c=>c.palette.id)).size!==12||
  !palettes.every(f=>compositions.some(c=>c.family===f.id)))throw new ColourInputError();
 if(base.strategy==="near-white")for(const palette of[...palettes,...compositions.map(c=>c.palette)]){
  const {page,section,raised}=palette.surfaces;validateNearWhiteSurfaces({page,section,raised});
 }
 return {schema:"kanbien.colour-policy/v4",...base,compositions};
}
export const directionColourFieldGuide={
 primaryAnchors:"Accepted opaque sRGB primary colours. Hue chooses the family; the complete anchor fixes approved lightness/chroma.",
 secondaryAnchors:"Accepted neighbours within60degrees of a primary; explicit requests snap inside the selected family.",
 accentAnchors:"Accepted distant companions at least80degrees from a primary; same/nearby treatments use accepted primary/neighbour hues instead.",
 surfaces:"Explicit page/section/raised/banner colours. Reading surfaces must share a foreground polarity at4.5:1.",
 lightness:"Eleven strictly descending family-owned ramp stops; chroma limits and highlight/shadow scales are bounded.",
 defaultFamily:"Registered fallback for primary chroma below.015; normal hue ties use lexical family ID then HEX order.",
 compositions:"v4: twelve approved variants. Select the nearest anchor family first, then the closest request hue within it. Variant primary hue stays within5degrees of its parent; this is a quantisation allowance, not a new hue vocabulary.",
 strategy:"v4 additionally admits near-white: all three reading surfaces must have post-HEX L>=.96 and C<=.01. Hero is unrestricted by this bound. Legacy v2/v3 retain six strategies.",
}as const;
