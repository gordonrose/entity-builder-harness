import {validateColourSelection,ColourInputError} from "../../01.tokens/schema/colour.schema.js";
import {validateDirectionColourPolicy,hueDistance,type DirectionColourPolicy} from "../../01.tokens/schema/direction-colour.schema.js";
import type {HexColour} from "../../01.tokens/colour-roles.js";
import {toOklch,toSrgbHex} from "./convertColour.js";
import {meaningfulColourChroma} from "./colourMetrics.js";
import {colourFamilyNames,colourStops,type ColourFamily} from "./generateFamilies.js";

export function selectDirectionPalette(rawSelection:unknown,rawPolicy:unknown){
 return selectDirectionPaletteForTheme(rawSelection,rawPolicy,rawPolicy);
}
/** Internal theme routing: always choose family/composition from the preserved default. */
export function selectDirectionPaletteForTheme(rawSelection:unknown,rawPolicy:unknown,rawRouting:unknown){
 const requested=validateColourSelection(rawSelection),policy=validateDirectionColourPolicy(rawPolicy),seed=toOklch(requested.primary);
 if(requested.theme!=="light")throw new ColourInputError();
 const routing=validateDirectionColourPolicy(rawRouting);
 if(routing.direction!==policy.direction||routing.strategy!==policy.strategy||routing.defaultFamily!==policy.defaultFamily||
  routing.palettes.some(f=>!policy.palettes.some(p=>p.id===f.id&&p.primaryAnchors.length===f.primaryAnchors.length))||
  (routing.schema==="kanbien.colour-policy/v4"&&(policy.schema!=="kanbien.colour-policy/v4"||routing.compositions.some(c=>!policy.compositions.some(p=>p.family===c.family&&p.request===c.request&&p.palette.id===c.palette.id)))))throw new ColourInputError();
 const grey=seed.c<meaningfulColourChroma;
 const candidates=routing.palettes.flatMap(family=>family.primaryAnchors.map(primary=>({family,primary,distance:hueDistance(seed.h,toOklch(primary).h)})));
 const lexical=(a:string,b:string)=>a<b?-1:a>b?1:0;
 candidates.sort((a,b)=>a.distance-b.distance||lexical(a.family.id,b.family.id)||lexical(a.primary,b.primary));
 const chosen=grey?{family:routing.palettes.find(f=>f.id===routing.defaultFamily)!,primary:routing.palettes.find(f=>f.id===routing.defaultFamily)!.primaryAnchors[0]!}:candidates[0]!;
 const anchorFamily=policy.palettes.find(f=>f.id===chosen.family.id)!;
 const routedComposition=!grey&&routing.schema==="kanbien.colour-policy/v4"?[...routing.compositions].filter(c=>c.family===anchorFamily.id)
  .sort((a,b)=>hueDistance(seed.h,toOklch(a.request).h)-hueDistance(seed.h,toOklch(b.request).h)||lexical(a.palette.id,b.palette.id))[0]!:null;
 const composition=routedComposition&&policy.schema==="kanbien.colour-policy/v4"?policy.compositions.find(c=>c.palette.id===routedComposition.palette.id)!:null;
 const family=composition?.palette??anchorFamily,primary=composition?.palette.primaryAnchors[0]??anchorFamily.primaryAnchors[chosen.family.primaryAnchors.indexOf(chosen.primary)]!,primaryHue=toOklch(primary).h;
 const nearest=(choices:readonly HexColour[],preference:HexColour|null)=>[...choices].sort((a,b)=>{
  const h=toOklch(preference??choices[0]!).h;return hueDistance(h,toOklch(a).h)-hueDistance(h,toOklch(b).h)||lexical(a,b);
 })[0]!;
 const neighbours=family.secondaryAnchors.filter(c=>hueDistance(primaryHue,toOklch(c).h)<=60);
 const secondary=policy.strategy==="same-hue"?primary:nearest(neighbours,requested.secondary);
 const distant=family.accentAnchors.filter(c=>hueDistance(primaryHue,toOklch(c).h)>=80);
 const accent=policy.strategy==="same-hue"?primary:policy.strategy==="nearby-hue"?secondary:nearest(distant,null);
 const resolved={primary,secondary,theme:"light"as const};
 const notes=[`Requested primary ${requested.primary} maps to ${primary} in ${family.label}.`,
  grey?"Low-chroma primary: registered default palette family used.":"Closest accepted primary hue selected; approved anchor lightness and chroma replace the request."];
 if(requested.secondary)notes.push(`Requested secondary ${requested.secondary} maps to ${secondary} within the selected family.`);
 if(composition)notes.push(`Closest accepted hue family ${anchorFamily.label}; approved composition ${family.label} selected by original request hue within that family.`);
 return {requested,resolved,accent,family,anchorFamily,composition:composition?.palette.id??null,direction:policy.direction,strategy:policy.strategy,hueDistance:grey?null:hueDistance(seed.h,toOklch(chosen.primary).h),usedGreyFallback:grey,notes};
}
export type DirectionPaletteSelection=ReturnType<typeof selectDirectionPalette>;
export function generateDirectionFamilies(mapped:DirectionPaletteSelection,policy:DirectionColourPolicy){
 const {family}=mapped,primary=toOklch(mapped.resolved.primary),secondary=toOklch(mapped.resolved.secondary),accent=toOklch(mapped.accent),neutral=toOklch(family.neutral);
 const muted=policy.strategy==="muted-accent",strong=policy.strategy==="high-contrast-accent";
 const configs:Record<ColourFamily,readonly[number,number]>={primary:[primary.h,primary.c],secondary:[secondary.h,secondary.c*.8],
  accent:[accent.h,accent.c*(muted?.35:strong?1:.75)],neutral:[0,0],"tinted-neutral":[neutral.h,Math.min(neutral.c,.04)],
  success:[145,.15],warning:[85,.15],error:[25,.19],info:[250,.14]};
 const families=Object.fromEntries(colourFamilyNames.map(name=>{
  const [h,c]=configs[name];const status=["success","warning","error","info"].includes(name);
  return [name,colourStops.map((stop,i)=>{const l=family.lightness[i]!;
   const scale=status?1:l>.68?family.highlightChroma+(1-family.highlightChroma)*((1-l)/.32)**2:family.shadowChroma+(1-family.shadowChroma)*(l/.68)**2;
   return {stop,...toSrgbHex({l,c:Math.min(family.maximumChroma,c)*scale,h})};})];
 }))as ReturnType<typeof import("./generateFamilies.js").generateFamilies>["families"];
 return {families,notes:mapped.notes,achromaticPrimary:false,achromaticSecondary:false};
}
