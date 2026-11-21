import source from '../../01.tokens/06.colour/palettes/pair-recipes.v1.json' with {type:'json'};
import {contrastRatio} from '@kanbien/design-system/colour';
import {PaletteInputError,paletteRules,fingerprint} from './config.js';
import {validatePaletteIndex,compare,type PaletteIndex,type IndexedColour} from './catalogue.js';
import {checkRequest,seededRandom,paletteRoles,type PaletteRequest,type PaletteSwatch} from './generate.js';
import {distanceSquared,getEraTargets,scoreSeasonal,scorePaletteFeeling,termsScore,clamp,validatePaletteColour,type PaletteColour,type EraTargets} from './scoring.js';

export function validatePairRecipes(r:typeof source):void {
  const fail=()=>{throw new PaletteInputError('configuration');};
  if(!r||r.version!=='pair-first-v1'||r.calibrationStatus!=='experimental-unvalidated'||r.recipes?.length!==6||new Set(r.recipes.map(v=>v.id)).size!==6)fail();
  for(const recipe of r.recipes){
    if(!recipe.id||!recipe.label||!Number.isFinite(recipe.lightnessGap)||recipe.lightnessGap<=0||recipe.lightnessGap>1)fail();
    for(const key of ['lightL','lightC','darkL','darkC','hueGap'] as const){const v=recipe[key];if(!Array.isArray(v)||v.length!==2||!v.every(Number.isFinite)||v[0]!<0||v[0]!>v[1]!||v[1]!>(key==='hueGap'?180:1))fail();}
  }
  for(const n of [r.minimumPairDistance,r.alternativeDistance,...Object.values(r.accent)])if(!Number.isFinite(n)||n<=0)fail();
  for(const key of ['dominants','companions','pairShortlist','alternatives'] as const)if(!Number.isInteger(r.sampling[key])||r.sampling[key]<1||r.sampling[key]>(key==='alternatives'?8:512))fail();
  for(const key of ['lightnessCell','chromaCell','hueCell'] as const)if(!Number.isFinite(r.sampling[key])||r.sampling[key]<=0)fail();
}
validatePairRecipes(source);
function freeze<T>(v:T):T {if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
export const pairRecipes=freeze(source);
export const pairRecipeFingerprint=fingerprint(JSON.stringify(pairRecipes));
export interface PairFirstRequest extends PaletteRequest {includeAccent?:boolean;recipe?:string}
export interface PairFirstPalette {
  status:'ok';key:string;swatches:readonly PaletteSwatch[];inputs:PairFirstRequest;
  recipe:string;recipeLabel:string;pairStrength:number;accentStrategy:string|null;
  scores:{feeling:number;era:number|null;accentEra:number|null;seasonal:number|null;aggregate:number};
  versions:PaletteIndex['versions'] & {pairEngine:string;pairRules:string};
}
export interface PairFirstResult {status:'ok'|'no-match'|'exhausted';palettes:PairFirstPalette[];eligiblePairs:number;partial:boolean}
const gap=(a:PaletteColour,b:PaletteColour)=>{if(a.h===null||b.h===null||a.c<.02||b.c<.02)return null;const d=Math.abs(a.h-b.h)%360;return Math.min(d,360-d);};
const dist=(a:PaletteColour,b:PaletteColour)=>Math.sqrt(distanceSquared(a.lab,b.lab));
const within=(n:number,r:readonly number[])=>n>=r[0]!&&n<=r[1]!;
/** Composition eligibility, not a beauty probability. Both orientations allowed. */
export function assessPair(a:PaletteColour,b:PaletteColour,recipeId:string):{eligible:boolean;strength:number} {
  validatePaletteColour(a);validatePaletteColour(b);return pairAssessment(a,b,recipeId);
}
function pairAssessment(a:PaletteColour,b:PaletteColour,recipeId:string):{eligible:boolean;strength:number} {
  const r=pairRecipes.recipes.find(r=>r.id===recipeId);if(!r)throw new PaletteInputError('request');
  const [light,dark]=a.L>=b.L?[a,b]:[b,a],h=gap(a,b),delta=light.L-dark.L;
  const eligible=a.hex.toUpperCase()!==b.hex.toUpperCase()&&within(light.L,r.lightL)&&within(light.c,r.lightC)&&within(dark.L,r.darkL)&&within(dark.c,r.darkC)&&delta>=r.lightnessGap&&dist(a,b)>=pairRecipes.minimumPairDistance&&(r.hueGap[1]===180&&r.hueGap[0]===0||(h!==null&&within(h,r.hueGap)));
  return {eligible,strength:eligible?clamp(.6+.25*clamp((delta-r.lightnessGap)/.4)+.15*clamp(dist(a,b)/.7)):0};
}
/** The accent must differ from BOTH base colours through an explicit relationship. */
export function assessAccent(a:PaletteColour,b:PaletteColour,c:PaletteColour):{eligible:boolean;strategy:string|null;strength:number} {
  [a,b,c].forEach(validatePaletteColour);return accentAssessment(a,b,c);
}
function accentAssessment(a:PaletteColour,b:PaletteColour,c:PaletteColour):{eligible:boolean;strategy:string|null;strength:number} {
  const r=pairRecipes.accent,d=Math.min(dist(a,c),dist(b,c));
  if(new Set([a,b,c].map(v=>v.hex.toUpperCase())).size!==3||d<r.minimumDistance)return {eligible:false,strategy:null,strength:0};
  const hs=[gap(a,c),gap(b,c)].filter((h):h is number=>h!==null);
  const strategy=c.c>=r.vividChroma&&Math.max(a.c,b.c)<=r.restrainedBaseChroma&&c.c-Math.max(a.c,b.c)>=r.chromaLift?'vivid-against-restrained':c.c>=r.hueChroma&&hs.length>0&&Math.min(...hs)>=r.hueSeparation?'contrasting-hue':Math.min(Math.abs(c.L-a.L),Math.abs(c.L-b.L))>=r.lightnessSeparation?'lightness-counterpoint':null;
  return {eligible:strategy!==null,strategy,strength:strategy?clamp(d/.5):0};
}
/** Pair fit uses the existing feeling terms on two real colours (2:1 area). */
function pairFeeling(a:IndexedColour,b:IndexedColour,r:PaletteRequest):number {
  const h=gap(a,b),intensities=[a.intensity,b.intensity];
  const f={meanL:(2*a.L+b.L)/3,meanIntensity:(2*a.intensity+b.intensity)/3,lightnessSpan:Math.abs(a.L-b.L),chromaSpan:Math.abs(a.intensity-b.intensity),peakIntensity:Math.max(...intensities),neutralPeak:Math.max(a.neutral,a.nearNeutral,b.neutral,b.nearNeutral),hueSpread:h===null?0:h/180*Math.min(...intensities)};
  return paletteRules.feelingColourWeight*(2*a.feelings[r.feeling]+b.feelings[r.feeling])/3+paletteRules.feelingRelationshipWeight*termsScore(f,paletteRules.feelings[r.feeling].palette);
}
function eraPair(a:IndexedColour,b:IndexedColour,e:EraTargets|null):number|null {
  if(!e)return null;
  return [a,b].reduce((s,c,i)=>s+Math.exp(-.5*distanceSquared(c.lab,e.targets[i]!.lab)/paletteRules.era.distanceSigma**2),0)/2;
}
/** Stratified representatives avoid thousands of near-identical catalogue entries. */
function pool(cs:readonly IndexedColour[],limit:number,r:PaletteRequest,salt:number):IndexedColour[] {
  const groups=new Map<string,IndexedColour>(),s=pairRecipes.sampling;
  for(const c of cs){const key=[Math.floor(c.L/s.lightnessCell),Math.floor(c.c/s.chromaCell),c.c<.02?'neutral':Math.floor((c.h??0)/s.hueCell)].join(':');const old=groups.get(key);if(!old||c.feelings[r.feeling]>old.feelings[r.feeling]||(c.feelings[r.feeling]===old.feelings[r.feeling]&&compare(c.hex,old.hex)<0))groups.set(key,c);}
  const random=seededRandom((r.seed^salt)>>>0);
  return [...groups.entries()].sort(([a],[b])=>compare(a,b)).map(([,c])=>({c,n:random()})).sort((a,b)=>a.n-b.n||compare(a.c.hex,b.c.hex)).slice(0,limit).map(v=>v.c);
}
export function createPairFirstGenerator(raw:PaletteIndex) {
  const index=structuredClone(validatePaletteIndex(raw)),cs=index.colours.sort((a,b)=>compare(a.hex,b.hex));
  cs.forEach(c=>c.aliases.sort((a,b)=>compare(a.id,b.id)));
  const byId=new Map(cs.flatMap(c=>c.aliases.map(a=>[a.id,{c,a}] as const)));
  const bucket=(category?:string)=>category?cs.filter(c=>c.category===category):cs;
  return {generate(request:PairFirstRequest):PairFirstResult {
    if(!request||typeof request!=='object')throw new PaletteInputError('request');
    const r=structuredClone(request),{includeAccent=true,recipe,exclude=[],...base}=r;
    checkRequest(base);
    if(typeof includeAccent!=='boolean'||('recipe'in r&&(!recipe||!pairRecipes.recipes.some(v=>v.id===recipe)))||!Array.isArray(exclude)||exclude.length>10000||exclude.some(k=>typeof k!=='string'||!/^#[\dA-F]{6}\|#[\dA-F]{6}(\|#[\dA-F]{6})?$/.test(k)))throw new PaletteInputError('request');
    // Occasion terms currently describe three-colour compositions; never silently ignore them.
    if(!includeAccent&&(r.seasonal||r.constraints?.some(c=>c.foreground==='accent'||c.background==='accent')))throw new PaletteInputError('request');
    const pin=r.pinnedDominantId?byId.get(r.pinnedDominantId):undefined;
    if(r.pinnedDominantId&&(!pin||pin.c.category!==r.primaryCategory))throw new PaletteInputError('request');
    const primaries=pin?[pin.c]:pool(bucket(r.primaryCategory),pairRecipes.sampling.dominants,r,1),seconds=pool(bucket(r.secondaryCategory),pairRecipes.sampling.companions,r,2);
    const accents=includeAccent?pool(bucket(r.tertiaryCategory),pairRecipes.sampling.companions,r,3):[];
    const eraTargets=new Map(primaries.map(a=>[a.hex,r.eraSetting?getEraTargets(r.eraSetting,a):null]));
    type Pair={a:IndexedColour;b:IndexedColour;recipe:typeof source.recipes[number];strength:number;feeling:number;era:number|null;rank:number};
    const pairs:Pair[]=[];
    const constraints=(colours:readonly IndexedColour[])=>!r.constraints?.some(c=>{const a=colours[paletteRoles.indexOf(c.foreground)],b=colours[paletteRoles.indexOf(c.background)];return a&&b?contrastRatio(a.hex,b.hex)<c.minimumRatio:false;});
    for(const a of primaries)for(const b of seconds){
      if(!constraints([a,b]))continue;
      const matches=pairRecipes.recipes.filter(v=>!recipe||v.id===recipe).map(v=>({v,fit:pairAssessment(a,b,v.id)})).filter(v=>v.fit.eligible);if(!matches.length)continue;
      const feeling=pairFeeling(a,b,r),era=eraPair(a,b,eraTargets.get(a.hex)!);
      for(const {v,fit}of matches)pairs.push({a,b,recipe:v,strength:fit.strength,feeling,era,rank:.3*fit.strength+.7*(era===null?feeling:(.45*feeling+.35*era)/.8)});
    }
    pairs.sort((a,b)=>b.rank-a.rank||compare(a.a.hex+'|'+a.b.hex+'|'+a.recipe.id,b.a.hex+'|'+b.b.hex+'|'+b.recipe.id));
    // Keep candidates from every viable recipe, not just a single high-scoring style.
    const shortlisted:Pair[]=[];for(const recipe of pairRecipes.recipes){const group:Pair[]=[];for(const p of pairs.filter(p=>p.recipe.id===recipe.id)){
      if(group.some(q=>Math.max(dist(p.a,q.a),dist(p.b,q.b))<pairRecipes.alternativeDistance))continue;
      group.push(p);if(group.length===Math.ceil(pairRecipes.sampling.pairShortlist/6))break;
    }shortlisted.push(...group);}
    const candidates:PairFirstPalette[]=[],excluded=new Set(exclude);let viable=false;
    const versions={...index.versions,pairEngine:pairRecipes.version,pairRules:pairRecipeFingerprint};
    for(const p of shortlisted){
      const choices=includeAccent?accents.map(c=>({c,fit:accentAssessment(p.a,p.b,c)})).filter(v=>v.fit.eligible&&constraints([p.a,p.b,v.c])):[{c:null,fit:{eligible:true,strategy:null,strength:0}}];
      for(const {c,fit}of choices){const colours=c?[p.a,p.b,c]:[p.a,p.b],key=colours.map(c=>c.hex).join('|');viable=true;if(excluded.has(key)||excluded.has(p.a.hex+'|'+p.b.hex))continue;
        const feeling=c?scorePaletteFeeling([p.a,p.b,c],r.feeling):p.feeling;
        const era=p.era; // Deliberately pair-only: the accent cannot rescue a weak foundation.
        const seasonal=r.seasonal&&c?scoreSeasonal([p.a,p.b,c],r.seasonal):null;
        const target=eraTargets.get(p.a.hex),accentEra=c&&target?Math.exp(-.5*distanceSquared(c.lab,target.targets[2].lab)/paletteRules.era.distanceSigma**2):null;
        const w=paletteRules.generation.weights,accentFeeling=c?.feelings[r.feeling]??feeling;
        const accentDescriptor=(w.feeling*(.6*accentFeeling+.4*feeling)+(accentEra===null?0:w.era*accentEra)+(seasonal===null?0:w.seasonal*seasonal))/(w.feeling+(accentEra===null?0:w.era)+(seasonal===null?0:w.seasonal));
        const aggregate=c ? .75*p.rank+.25*(.25*fit.strength+.75*accentDescriptor) : p.rank;
        candidates.push({status:'ok',key,inputs:r,recipe:p.recipe.id,recipeLabel:p.recipe.label,pairStrength:p.strength,accentStrategy:fit.strategy,scores:{feeling,era,accentEra,seasonal,aggregate},versions,swatches:colours.map((v,i)=>({...((i===0&&pin)?pin.a:v.aliases[0]!),category:v.category,role:paletteRoles[i]!,oklch:{l:v.L,c:v.c,h:v.h}}))});
      }
    }
    candidates.sort((a,b)=>b.scores.aggregate-a.scores.aggregate||compare(a.key,b.key)||compare(a.recipe,b.recipe));
    const selected:PairFirstPalette[]=[];
    for(const c of candidates){
      if(selected.some(p=>Math.max(...c.swatches.slice(0,2).map((s,i)=>{const other=p.swatches[i]!;const a=byId.get(s.id)!.c,b=byId.get(other.id)!.c;return dist(a,b);}))<pairRecipes.alternativeDistance))continue;
      selected.push(c);if(selected.length===pairRecipes.sampling.alternatives)break;
    }
    return {status:selected.length?'ok':viable?'exhausted':'no-match',palettes:selected,eligiblePairs:pairs.length,partial:selected.length<pairRecipes.sampling.alternatives};
  }};
}
