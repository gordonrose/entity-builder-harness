import {resolveColours,toOklch,type ColourRole} from "@kanbien/design-system/colour";
import type {ColourCatalogue} from "../01.tokens/schema/colour-catalogue.schema.js";

// Project diversity guard on actual applied HEX values, not names or input seeds.
const sampledRoles=["surface.page","surface.section","surface.raised","banner.background","action.primary.background","action.secondary.background","accent.background","accent.subtle"]as const satisfies readonly ColourRole[];
const lab=(hex:string)=>{const {l,c,h}=toOklch(hex),angle=h*Math.PI/180;return [l,c*Math.cos(angle),c*Math.sin(angle)]as const;};
export function assessColourCoverage(catalogue:ColourCatalogue){
 const fingerprints=new Map<string,string>(),duplicates:string[][]=[],nearDuplicates:{cases:readonly string[];separation:number}[]=[];
 let cases=0,minimumSeparation=Infinity;
 for(const direction of catalogue.directions)for(const recipe of direction.recipes.filter(r=>r.version===4)){
  const results=catalogue.presets.map(preset=>{
   const result=resolveColours({primary:preset.hex,secondary:null,theme:"light"},recipe.policy),id=recipe.id+"/"+preset.id;
   const fingerprint=JSON.stringify(result.roles),existing=fingerprints.get(fingerprint);
   if(existing)duplicates.push([existing,id]);else fingerprints.set(fingerprint,id);
   cases++;
   return {id,colours:sampledRoles.map(role=>lab(result.roles[role]))};
  });
  for(let a=0;a<results.length;a++)for(let b=a+1;b<results.length;b++){
   const x=results[a]!,y=results[b]!;
   const separation=Math.max(...x.colours.map((colour,i)=>Math.hypot(...colour.map((n,j)=>n-y.colours[i]![j]!))));
   minimumSeparation=Math.min(minimumSeparation,separation);
   if(separation<.04)nearDuplicates.push({cases:[x.id,y.id],separation});
  }
 }
 return {cases,distinctPalettes:fingerprints.size,minimumSeparation,duplicates,nearDuplicates};
}
