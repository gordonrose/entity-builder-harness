import {convertColourMetrics,toSrgbHex,type HarmonyOklch} from '@kanbien/design-system/colour';
import {classifyColour} from '../classify-colour.js';
import {classifyColourCategory} from '../classify-category.js';
import {namedColourCategories,type NamedColourCategory} from '../category-config.js';
import {paletteRules as rules,feelingIds,seasonalIds,PaletteInputError,directionById,type FeelingId,type SeasonalId,type Term,type SeasonalRule} from './config.js';
export type Lab=readonly [number,number,number];
export interface PaletteColour {
  hex:string; L:number;c:number;h:number|null;lab:Lab;intensity:number;
  cool:number;warm:number;pastel:number;earth:number;jewel:number;relativeChroma:number;
  neutral:number;nearNeutral:number;category:NamedColourCategory;categories:Record<NamedColourCategory,number>;
}
export type Triple<T>=readonly [T,T,T];
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export const labOf=(p:HarmonyOklch):Lab=>[p.l,p.c*Math.cos((p.h??0)*Math.PI/180),p.c*Math.sin((p.h??0)*Math.PI/180)];
export const distanceSquared=(a:Lab,b:Lab)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
export const hueUsable=(c:Pick<PaletteColour,'c'|'h'>)=>c.h!==null&&c.c>=rules.meaningfulChroma;
/** Single adapter: existing converters and classifiers, no competing colour model. */
export function paletteColour(hex:string):PaletteColour {
  const m=convertColourMetrics(hex),c=classifyColour(hex),category=classifyColourCategory(hex);
  return {hex,L:m.oklch.l,c:m.oklch.c,h:m.oklch.h,lab:labOf(m.oklch),intensity:clamp(m.oklch.c/rules.intensityChroma),cool:c.temperature.cool,warm:c.temperature.warm,pastel:c.tone.pastel,earth:c.tone.earth,jewel:c.tone.jewel,relativeChroma:m.oklch.c<rules.meaningfulChroma?0:clamp(m.relativeChroma),neutral:c.temperature.neutral,nearNeutral:c.temperature.nearNeutral,category:category.category,categories:{...category.categoryScores}};
}
export function validatePaletteColour(c:PaletteColour):void {
  if(!c||!/^#[\da-f]{6}$/i.test(c.hex)||![c.L,c.intensity,c.cool,c.warm,c.pastel,c.earth,c.jewel,c.relativeChroma,c.neutral,c.nearNeutral].every(n=>Number.isFinite(n)&&n>=0&&n<=1)||!Number.isFinite(c.c)||c.c<0||c.c>.5||(c.h!==null&&(!Number.isFinite(c.h)||c.h<0||c.h>360))||!Array.isArray(c.lab)||c.lab.length!==3||!c.lab.every(Number.isFinite)||!namedColourCategories.some(v=>v===c.category)||!c.categories||namedColourCategories.some(v=>!Number.isFinite(c.categories[v])||c.categories[v]<0||c.categories[v]>1))throw new PaletteInputError('colour');
}
export function termsScore(features:Record<string,number>,terms:readonly Term[]):number {
  let sum=0,weight=0;for(const t of terms){const v=features[t.feature];if(v===undefined||!Number.isFinite(v))throw new PaletteInputError('colour');sum+=clamp(1-Math.max(t.min-v,0,v-t.max)/t.falloff)*t.weight;weight+=t.weight;}return clamp(sum/weight);
}
function individual(c:PaletteColour,id:FeelingId):number {
  const f={L:c.L,intensity:c.intensity,cool:c.cool,warm:c.warm,pastel:c.pastel,earth:c.earth,jewel:c.jewel,relativeChroma:c.relativeChroma};
  return termsScore(f,rules.feelings[id].colour);
}
export function scoreColourFeeling(c:PaletteColour,id:FeelingId):number {validatePaletteColour(c);if(!feelingIds.includes(id))throw new PaletteInputError('request');return individual(c,id);}
export function paletteFeatures(p:Triple<PaletteColour>):Record<string,number> {
  if(!Array.isArray(p)||p.length!==3)throw new PaletteInputError('colour');p.forEach(validatePaletteColour);
  return trustedPaletteFeatures(p);
}
/** Internal hot path: inputs were validated once at engine construction. */
export function trustedPaletteFeatures(p:Triple<PaletteColour>):Record<string,number> {
  const ls=p.map(c=>c.L),is=p.map(c=>c.intensity);let spread=0;
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const a=p[i]!,b=p[j]!;if(hueUsable(a)&&hueUsable(b)){const d=Math.abs(a.h!-b.h!)%360;spread+=Math.min(d,360-d)/180*Math.min(a.intensity,b.intensity)/3;}}
  return {meanL:p.reduce((s,c,i)=>s+c.L*rules.areaFractions[i]!,0),meanIntensity:p.reduce((s,c,i)=>s+c.intensity*rules.areaFractions[i]!,0),lightnessSpan:Math.max(...ls)-Math.min(...ls),chromaSpan:Math.max(...is)-Math.min(...is),peakIntensity:Math.max(...is),neutralPeak:Math.max(...p.flatMap(c=>[c.neutral,c.nearNeutral])),warmAccent:p[2].warm,accentAboveDominant:clamp(p[2].L-p[0].L),hueSpread:spread};
}
export function scorePaletteFeeling(p:Triple<PaletteColour>,id:FeelingId):number {
  if(!feelingIds.includes(id))throw new PaletteInputError('request');const f=paletteFeatures(p);
  return rules.feelingColourWeight*p.reduce((s,c,i)=>s+individual(c,id)*rules.areaFractions[i]!,0)+rules.feelingRelationshipWeight*termsScore(f,rules.feelings[id].palette);
}
export const permutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]] as const;
export function trustedSeasonal(p:Triple<PaletteColour>,id:SeasonalId,f:Record<string,number>):number {
  const rule:SeasonalRule=rules.seasonal[id];
  if(rule.terms)return termsScore(f,rule.terms);
  return Math.max(...permutations.map(order=>Math.min(...rule.groups!.map((group,i)=>Math.max(...group.map(category=>p[order[i]!]!.categories[category as NamedColourCategory]))))));
}
export function scoreSeasonal(p:Triple<PaletteColour>,id:SeasonalId):number {
  if(!seasonalIds.includes(id))throw new PaletteInputError('request');return trustedSeasonal(p,id,paletteFeatures(p));
}
export interface EraTarget {requested:HarmonyOklch;realised:HarmonyOklch;hex:string;lab:Lab;gamutAdjusted:boolean}
export interface EraTargets {direction:string;policy:'fixed'|'relative';rotated:boolean;targets:Triple<EraTarget>}
export function getEraTargets(direction:string,dominant:PaletteColour):EraTargets {
  validatePaletteColour(dominant);const d=directionById(direction),refs=d.referenceHexes.map(paletteColour),base=refs[0]!;
  const policy=rules.era.fixedHueDirections.includes(direction)?'fixed':'relative';
  const rotated=policy==='relative'&&hueUsable(base)&&hueUsable(dominant),rotation=rotated?dominant.h!-base.h!:0;
  const targets=refs.map(ref=>{const h=ref.h===null?null:((ref.h+(hueUsable(ref)?rotation:0))%360+360)%360;const requested={l:ref.L,c:ref.c,h};const mapped=toSrgbHex({...requested,h:h??0});const realised=convertColourMetrics(mapped.hex).oklch;return{requested,realised,hex:mapped.hex,lab:labOf(realised),gamutAdjusted:mapped.gamutReduced};}) as unknown as Triple<EraTarget>;
  return {direction,policy,rotated,targets};
}
export function scoreEra(p:Triple<PaletteColour>,targets:EraTargets):number {
  if(!Array.isArray(p)||p.length!==3||!targets||targets.targets.length!==3)throw new PaletteInputError('colour');
  p.forEach(validatePaletteColour);return p.reduce((s,c,i)=>s+Math.exp(-.5*distanceSquared(c.lab,targets.targets[i]!.lab)/rules.era.distanceSigma**2),0)/3;
}
