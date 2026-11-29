import {colourRecord,hexColour,ColourInputError,toOklch,toSrgbHex,validateDirectionPalette,validateThemedColourPolicy,validateDarkSurfaces,validateDesertSurfaces,type CompositionColourPolicy,type ThemedColourPolicy,type DirectionPalette} from "@kanbien/design-system/colour";

export interface DarkFamilyTreatment {
 readonly family:string;readonly neutral:`#${string}`;readonly surfaces:DirectionPalette["surfaces"];
 readonly primaryLightness:number;readonly highlightChroma:number;readonly shadowChroma:number;
}
export interface DesertFamilyTreatment {readonly family:string;readonly neutral:`#${string}`;readonly surfaces:Pick<DirectionPalette["surfaces"],"page"|"section"|"raised">}
export interface ColourThemeSet {readonly direction:string;readonly rationale:string;readonly families:readonly DarkFamilyTreatment[];readonly desert?:readonly DesertFamilyTreatment[]}
export function validateColourThemeSets(raw:unknown,directions:readonly {readonly direction:string;readonly palettes:readonly {readonly palette:DirectionPalette}[]}[]):readonly ColourThemeSet[]{
 const root=colourRecord(raw,["schema","sets"]);
 const desert=root.schema==="kanbien.colour-theme-sets/v2";
 if((root.schema!=="kanbien.colour-theme-sets/v1"&&!desert)||!Array.isArray(root.sets)||root.sets.length!==directions.length)throw new ColourInputError();
 const sets=root.sets.map(value=>{
  const set=colourRecord(value,["direction","rationale","families",...(desert?["desert"]:[])]),direction=directions.find(d=>d.direction===set.direction);
  if(!direction||typeof set.rationale!=="string"||!set.rationale.trim()||set.rationale.length>1200||/[<>\x00-\x1f]/.test(set.rationale)||!Array.isArray(set.families)||set.families.length!==3)throw new ColourInputError();
  const families=set.families.map(value=>{
   const f=colourRecord(value,["family","neutral","surfaces","primaryLightness","highlightChroma","shadowChroma"]),base=direction.palettes.find(p=>p.palette.id===f.family)?.palette;
   if(!base)throw new ColourInputError();
   for(const [key,min,max]of[["primaryLightness",.25,.45],["highlightChroma",.05,1],["shadowChroma",.1,1]]as const){const v=f[key];if(typeof v!=="number"||!Number.isFinite(v)||v<min||v>max)throw new ColourInputError();}
   const surface=colourRecord(f.surfaces,["page","section","raised","banner"]);
   const surfaces=validateDarkSurfaces(surface);
   const result={family:base.id,neutral:hexColour(f.neutral),surfaces,primaryLightness:f.primaryLightness as number,highlightChroma:f.highlightChroma as number,shadowChroma:f.shadowChroma as number};
   darkPalette(base,result);
   return result;
  });
  if(new Set(families.map(f=>f.family)).size!==3)throw new ColourInputError();
  let warm:DesertFamilyTreatment[]|undefined;
  if(desert){
   if(!Array.isArray(set.desert)||set.desert.length!==3)throw new ColourInputError();
   warm=set.desert.map(raw=>{
    const f=colourRecord(raw,["family","neutral","surfaces"]),base=direction.palettes.find(p=>p.palette.id===f.family)?.palette;
    if(!base)throw new ColourInputError();const surfaces=validateDesertSurfaces(f.surfaces),neutral=hexColour(f.neutral);
    if(neutral!==surfaces.page)throw new ColourInputError();
    validateDirectionPalette({...base,neutral,surfaces:{...base.surfaces,...surfaces}});
    return {family:base.id,neutral,surfaces};
   });
   if(new Set(warm.map(f=>f.family)).size!==3)throw new ColourInputError();
  }
  return {direction:direction.direction,rationale:set.rationale,families,...(warm?{desert:warm}:{})};
 });
 if(new Set(sets.map(s=>s.direction)).size!==sets.length)throw new ColourInputError();
 return sets;
}
function darkPalette(base:DirectionPalette,treatment:DarkFamilyTreatment):DirectionPalette {
 // The family authors supply the lightness ceiling. Hue remains the accepted
 // anchor hue; normal shared gamut reduction handles dark saturated anchors.
 return validateDirectionPalette({...base,neutral:treatment.neutral,surfaces:treatment.surfaces,
  primaryAnchors:base.primaryAnchors.map(hex=>{const p=toOklch(hex);return toSrgbHex({...p,l:Math.min(p.l,treatment.primaryLightness)}).hex;}),
  highlightChroma:treatment.highlightChroma,shadowChroma:treatment.shadowChroma});
}
export function compileColourThemePolicy(base:CompositionColourPolicy,set:ColourThemeSet,includeDesert=false):ThemedColourPolicy {
 if(base.direction!==set.direction)throw new ColourInputError();
 const treatment=(id:string)=>{const f=set.families.find(f=>f.family===id);if(!f)throw new ColourInputError();return f;};
 const themes={light:base,dark:{...base,strategy:base.strategy==="near-white"?"contrasting-accent"as const:base.strategy,
  palettes:base.palettes.map(p=>darkPalette(p,treatment(p.id))),
  compositions:base.compositions.map(c=>({...c,palette:darkPalette(c.palette,treatment(c.family))}))}};
 if(!includeDesert)return validateThemedColourPolicy({schema:"kanbien.colour-policy/v5",themes});
 if(!set.desert||set.desert.length!==3)throw new ColourInputError();
 const warm=(palette:DirectionPalette,id:string)=>{
  const f=set.desert!.find(f=>f.family===id);if(!f)throw new ColourInputError();
  return validateDirectionPalette({...palette,neutral:f.neutral,surfaces:{...palette.surfaces,...f.surfaces}});
 };
 return validateThemedColourPolicy({schema:"kanbien.colour-policy/v6",themes:{...themes,desert:{...base,strategy:base.strategy==="near-white"?"contrasting-accent":base.strategy,
  palettes:base.palettes.map(p=>warm(p,p.id)),compositions:base.compositions.map(c=>({...c,palette:warm(c.palette,c.family)}))}}});
}
