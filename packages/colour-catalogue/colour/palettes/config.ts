import registrySource from '../../01.tokens/06.colour/palettes/palette-profile-registry.json' with {type:'json'};
import rulesSource from '../../01.tokens/06.colour/palettes/palette-scoring-rules.json' with {type:'json'};
import {namedColourCategories} from '../category-config.js';
export class PaletteInputError extends Error {
  readonly code='colour.palette.invalid';
  constructor(readonly reason:'configuration'|'colour'|'catalogue'|'alias-conflict'|'index'|'request') {
    super('Invalid palette '+reason+'.');this.name='PaletteInputError';
  }
}
export const feelingIds=['business','calm','cute','vintage','sophisticated','fancy','playful','artistic','loud','futuristic'] as const;
export type FeelingId=typeof feelingIds[number];
export const seasonalIds=['christmas','diwali','halloween','hanukkah','holi','kwanzaa','lunarNewYear','valentinesDay'] as const;
export type SeasonalId=typeof seasonalIds[number];
export interface Term {feature:string;min:number;max:number;falloff:number;weight:number}
export interface SeasonalRule {variant:string;groups?:string[][];terms?:Term[]}
export type Direction=typeof registrySource.directions[number];
const colourFeatures=['L','intensity','cool','warm','pastel','earth','jewel','relativeChroma'];
const paletteFeatures=['meanL','meanIntensity','lightnessSpan','chromaSpan','peakIntensity','neutralPeak','warmAccent','accentAboveDominant','hueSpread'];
export function validatePaletteConfiguration(registry:typeof registrySource,rules:typeof rulesSource):void {
  const fail=()=>{throw new PaletteInputError('configuration');};
  const unique=(v:string[])=>new Set(v).size===v.length;
  const ids=registry.directions.map(d=>d.id);
  const same=(a:readonly string[],b:readonly string[])=>a.length===b.length&&a.every(v=>b.includes(v));
  if(registry.version!=='0.3.0'||rules.version!=='0.1.0'||registry.calibrationStatus!=='unvalidated'||rules.calibrationStatus!=='unvalidated')fail();
  if(!same(registry.categories,namedColourCategories)||!same(registry.feelings.map(f=>f.id),feelingIds)||!same(registry.seasonal.map(s=>s.id),seasonalIds))fail();
  if(registry.groups.length!==24||ids.length!==84||!unique(ids)||!unique(registry.groups.map(g=>g.id))||registry.directions.filter(d=>d.starter).length!==24||registry.groups.reduce((s,g)=>s+g.directions.length,0)!==86)fail();
  for(const g of registry.groups)if(!registry.sections.includes(g.section)||!g.label||!unique(g.directions)||g.directions.some(id=>!ids.includes(id)))fail();
  const hex=(h:string)=>/^#[\da-f]{6}$/i.test(h);
  for(const d of registry.directions)if(!d.label||!d.visualCue||d.referenceHexes.length!==3||!d.referenceHexes.every(hex)||!registry.groups.some(g=>g.directions.includes(d.id))||('parent'in d&&!ids.includes(d.parent!)))fail();
  for(const f of registry.feelings)if(f.googleTagPath!=='/Expressive/'+f.label)fail();
  for(const s of registry.seasonal)if(s.googleTagPath!=='/Seasonal/'+s.label)fail();
  for(const s of registry.sources)if(!/^https:\/\//.test(s.url))fail();
  const terms=(ts:Term[],features:string[])=>{if(!ts.length)fail();for(const t of ts)if(!features.includes(t.feature)||![t.min,t.max,t.falloff,t.weight].every(Number.isFinite)||t.min<0||t.max>1||t.min>t.max||t.falloff<=0||t.weight<=0)fail();};
  for(const id of feelingIds){terms(rules.feelings[id].colour,colourFeatures);terms(rules.feelings[id].palette,paletteFeatures);}
  for(const id of seasonalIds){const s:SeasonalRule=rules.seasonal[id];if(!s.variant||!!s.groups===!!s.terms)fail();if(s.terms)terms(s.terms,paletteFeatures);if(s.groups&&(s.groups.length<2||s.groups.length>3||s.groups.some(g=>!g.length||g.some(c=>!registry.categories.includes(c)))))fail();}
  const unit=(v:number)=>Number.isFinite(v)&&v>=0&&v<=1;
  if(!unit(rules.meaningfulChroma)||rules.meaningfulChroma===0||!unit(rules.intensityChroma)||rules.intensityChroma===0||rules.areaFractions.length!==3||!rules.areaFractions.every(unit)||Math.abs(rules.areaFractions.reduce((a,b)=>a+b,0)-1)>1e-9||Math.abs(rules.feelingColourWeight+rules.feelingRelationshipWeight-1)>1e-9)fail();
  if(!unit(rules.feelingColourWeight)||!unit(rules.feelingRelationshipWeight)||!(rules.era.distanceSigma>0)||rules.era.defaultHuePolicy!=='relative'||rules.era.fixedHueDirections.some(id=>!ids.includes(id)))fail();
  const g=rules.generation;
  if(g.neutralCompanions.length!==2||Object.values(g.occasionCompanions).some(p=>p.length!==2||!p.every(hex))||g.harmonyTypes.some(t=>!['analogous','triadic','splitComplementary','complementary','neutralAccent'].includes(t)))fail();
  if(g.engineVersion!=='catalogue-palette-v1'||g.prngVersion!=='mulberry32-v1'||![g.dominants,g.nearest,g.widenedNearest,g.maxTargetPairs].every(n=>Number.isInteger(n)&&n>0&&n<=32)||g.widenedNearest<g.nearest||!unit(g.scoreWindow)||!(g.temperature>0)||!(g.eraCompanionSigma>0)||!Object.values(g.weights).every(n=>unit(n)&&n>0)||!Object.values(g.categoryAnchors).every(hex)||!g.neutralCompanions.every(hex))fail();
}
validatePaletteConfiguration(registrySource,rulesSource);
function freeze<T>(value:T):T {if(value&&typeof value==='object'){for(const v of Object.values(value))freeze(v);Object.freeze(value);}return value;}
export const paletteRegistry=freeze(registrySource);
export const paletteRules=freeze(rulesSource);
/** Stable non-security identity; SHA-256 build fingerprints accompany the index. */
export function fingerprint(text:string):string {let h=2166136261;for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);return(h>>>0).toString(16).padStart(8,'0');}
export const paletteConfigFingerprint=fingerprint(JSON.stringify([paletteRegistry,paletteRules]));
export function directionById(id:string):Direction {const d=paletteRegistry.directions.find(d=>d.id===id);if(!d)throw new PaletteInputError('request');return d;}
