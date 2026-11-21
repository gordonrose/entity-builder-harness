import {generateHarmony,contrastRatio,type HarmonyType} from '@kanbien/design-system/colour';
import {paletteRules as rules,paletteRegistry,feelingIds,seasonalIds,PaletteInputError,directionById,type FeelingId,type SeasonalId,type SeasonalRule} from './config.js';
import {validatePaletteIndex,compare,type PaletteIndex,type IndexedColour,type PaletteAlias} from './catalogue.js';
import {paletteColour,distanceSquared,getEraTargets,termsScore,trustedPaletteFeatures,trustedSeasonal,permutations,type Triple,type Lab,type EraTargets} from './scoring.js';
import type {NamedColourCategory} from '../category-config.js';
export const paletteRoles=['dominant','secondary','accent'] as const;
export type PaletteRole=typeof paletteRoles[number];
export interface PaletteRequest {
  primaryCategory:NamedColourCategory;feeling:FeelingId;eraSetting?:string;seasonal?:SeasonalId;seed:number;
  secondaryCategory?:NamedColourCategory;tertiaryCategory?:NamedColourCategory;
  pinnedDominantId?:string;exclude?:readonly string[];
  constraints?:readonly {foreground:PaletteRole;background:PaletteRole;minimumRatio:number}[];
}
export interface PaletteSwatch extends PaletteAlias {category:NamedColourCategory;oklch:{l:number;c:number;h:number|null};role:PaletteRole}
export interface PaletteSuccess {
  status:'ok';swatches:Triple<PaletteSwatch>;key:string;seed:number;inputs:PaletteRequest;
  scores:{feeling:number;era:number|null;seasonal:number|null;aggregate:number;targetDistance:number};
  relationship:string;eraVisualCue:string|null;eraTargets:EraTargets|null;
  versions:PaletteIndex['versions'];candidateCount:number;widened:boolean;
}
export type PaletteResult=PaletteSuccess|{status:'exhausted'|'no-match';seed:number;inputs:PaletteRequest;versions:PaletteIndex['versions'];widened:true};
interface Pair {relationship:string;secondary:Lab;accent:Lab}
interface Candidate {p:Triple<IndexedColour>;key:string;scores:PaletteSuccess['scores'];relationship:string;era:EraTargets|null}
export function seededRandom(seed:number):()=>number {let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
export function checkRequest(r:PaletteRequest):void {
  for(const key of ['secondaryCategory','tertiaryCategory'] as const)if(r&&key in r&&!paletteRegistry.categories.includes(r[key]!))throw new PaletteInputError('request');
  if(!r||Object.keys(r).some(k=>!['primaryCategory','secondaryCategory','tertiaryCategory','feeling','eraSetting','seasonal','seed','pinnedDominantId','exclude','constraints'].includes(k))||!paletteRegistry.categories.includes(r.primaryCategory)||!feelingIds.includes(r.feeling)||!Number.isInteger(r.seed)||r.seed<0||r.seed>0xffffffff||('eraSetting'in r&&typeof r.eraSetting!=='string')||('seasonal'in r&&!seasonalIds.includes(r.seasonal!))||('pinnedDominantId'in r&&(typeof r.pinnedDominantId!=='string'||!r.pinnedDominantId))||('exclude'in r&&(!Array.isArray(r.exclude)||r.exclude.length>10000||r.exclude.some(k=>typeof k!=='string'||!/^#[\dA-F]{6}\|#[\dA-F]{6}\|#[\dA-F]{6}$/.test(k)))))throw new PaletteInputError('request');
  if(r.eraSetting)directionById(r.eraSetting);
  if(r.eraSetting==='')throw new PaletteInputError('request');
  if('constraints'in r&&(!Array.isArray(r.constraints)||r.constraints.length>6||r.constraints.some(c=>!c||Object.keys(c).some(k=>!['foreground','background','minimumRatio'].includes(k))||!paletteRoles.includes(c.foreground)||!paletteRoles.includes(c.background)||c.foreground===c.background||!Number.isFinite(c.minimumRatio)||c.minimumRatio<1||c.minimumRatio>21)))throw new PaletteInputError('request');
}
function targetPairs(d:IndexedColour,r:PaletteRequest,era:EraTargets|null):Pair[] {
  const pairs:Pair[]=[],seen=new Set<string>();
  const add=(relationship:string,secondary:Lab,accent:Lab)=>{const key=JSON.stringify([secondary,accent]);if(!seen.has(key)){seen.add(key);pairs.push({relationship,secondary,accent});}};
  if(era)add('era-reference',era.targets[1].lab,era.targets[2].lab);
  if(r.seasonal){
    const rule:SeasonalRule=rules.seasonal[r.seasonal];
    if(rule.groups){
      const anchors=rules.generation.categoryAnchors;
      // All assignments are role-distinct, including the chosen dominant's motif slot.
      for(const order of permutations){const targets=[d.lab,d.lab,d.lab];for(let i=0;i<rule.groups.length;i++){const group=rule.groups[i]!;const category=[...group].sort((a,b)=>d.categories[b as NamedColourCategory]-d.categories[a as NamedColourCategory]||compare(a,b))[0] as NamedColourCategory;targets[order[i]!]=paletteColour(anchors[category]).lab;}
        if(targets[1]===d.lab)targets[1]=paletteColour(rules.generation.neutralCompanions[0]!).lab;
        if(targets[2]===d.lab)targets[2]=paletteColour(rules.generation.neutralCompanions[1]!).lab;
        add('occasion:'+r.seasonal,targets[1]!,targets[2]!);
      }
    }else {const pair=rules.generation.occasionCompanions[r.seasonal==='diwali'?'diwali':'holi'];add('occasion:'+r.seasonal,paletteColour(pair[0]!).lab,paletteColour(pair[1]!).lab);}
  }
  for(const type of rules.generation.harmonyTypes){
    const result=generateHarmony(d.hex,type as HarmonyType,{meaningfulHueChroma:rules.meaningfulChroma});
    if(result.status!=='ok')continue;
    const others=result.colours.filter(c=>c.hex.toUpperCase()!==d.hex).map(c=>paletteColour(c.hex).lab);
    const s=others[0],a=others[others.length-1];if(!s||!a)continue;
    const compatible=(x:Lab,y:Lab)=>!era||(distanceSquared(x,era.targets[1].lab)<=rules.generation.eraCompanionSigma**2&&distanceSquared(y,era.targets[2].lab)<=rules.generation.eraCompanionSigma**2);
    if(compatible(s,a))add('harmony:'+type,s,a);if(compatible(a,s))add('harmony:'+type+':reversed',a,s);
  }
  if(!pairs.length)add('authored-neutral-companions',paletteColour(rules.generation.neutralCompanions[0]!).lab,paletteColour(rules.generation.neutralCompanions[1]!).lab);
  return pairs.slice(0,rules.generation.maxTargetPairs);
}
/** Bounded O(n*k) exact nearest search. No external index/dependency. */
export function nearestColours(colours:readonly IndexedColour[],target:Lab,count:number):IndexedColour[] {
  if(!Array.isArray(target)||target.length!==3||!target.every(Number.isFinite)||!Number.isInteger(count)||count<1||count>32)throw new PaletteInputError('request');
  const best:{c:IndexedColour;d:number}[]=[];
  for(const c of colours){const d=distanceSquared(c.lab,target);if(best.length===count&&(d>best[count-1]!.d||(d===best[count-1]!.d&&compare(c.hex,best[count-1]!.c.hex)>=0)))continue;
    let i=0;while(i<best.length&&(best[i]!.d<d||(best[i]!.d===d&&compare(best[i]!.c.hex,c.hex)<0)))i++;
    best.splice(i,0,{c,d});if(best.length>count)best.pop();
  }return best.map(v=>v.c);
}
/** Construct once outside React; immutable private copy protects seeded reproducibility. */
export function createPaletteGenerator(raw:PaletteIndex) {
  const index=structuredClone(validatePaletteIndex(raw));
  const colours=index.colours.sort((a,b)=>compare(a.hex,b.hex));
  for(const c of colours)c.aliases.sort((a,b)=>compare(a.id,b.id));
  const byId=new Map(colours.flatMap(c=>c.aliases.map(a=>[a.id,{colour:c,alias:a}] as const)));
  const buckets=new Map(paletteRegistry.categories.map(category=>[category,colours.filter(c=>c.category===category)]));
  return {
    lookup(id:string):PaletteAlias|undefined {const a=byId.get(id)?.alias;return a?{...a}:undefined;},
    nearest(hex:string,category?:NamedColourCategory):PaletteAlias|undefined {
      if(category&&!buckets.has(category))throw new PaletteInputError('request');
      const c=nearestColours(category?buckets.get(category)!:colours,paletteColour(hex).lab,1)[0];return c?{...c.aliases[0]!}:undefined;
    },
    generatePalette(request:PaletteRequest):PaletteResult {
      checkRequest(request);const r=structuredClone(request),random=seededRandom(r.seed),exclude=new Set(r.exclude??[]);
      const pinned=r.pinnedDominantId?byId.get(r.pinnedDominantId):undefined;
      if(r.pinnedDominantId&&(!pinned||pinned.colour.category!==r.primaryCategory))throw new PaletteInputError('request');
      const dominants=pinned?[pinned.colour]:buckets.get(r.primaryCategory)!.map(c=>({c,key:-Math.log(Math.max(Number.MIN_VALUE,random()))/(.05+c.feelings[r.feeling])})).sort((a,b)=>a.key-b.key||compare(a.c.hex,b.c.hex)).slice(0,rules.generation.dominants).map(v=>v.c);
      let hadViable=false;
      for(const [pass,count]of [rules.generation.nearest,rules.generation.widenedNearest].entries()){
        const candidates=new Map<string,Candidate>(),nearCache=new Map<string,IndexedColour[]>();
        const near=(lab:Lab,category?:NamedColourCategory)=>{const key=JSON.stringify([lab,category??null]);let pool=nearCache.get(key);if(!pool){pool=nearestColours(category?buckets.get(category)!:colours,lab,count);nearCache.set(key,pool);}return pool;};
        for(const d of dominants){
          const era=r.eraSetting?getEraTargets(r.eraSetting,d):null;
          for(const pair of targetPairs(d,r,era))for(const s of near(pair.secondary,r.secondaryCategory))for(const a of near(pair.accent,r.tertiaryCategory)){
            if(d.hex===s.hex||d.hex===a.hex||s.hex===a.hex)continue;
            const p:Triple<IndexedColour>=[d,s,a],key=p.map(c=>c.hex).join('|');
            if(r.constraints?.some(c=>contrastRatio(p[paletteRoles.indexOf(c.foreground)]!.hex,p[paletteRoles.indexOf(c.background)]!.hex)<c.minimumRatio))continue;
            hadViable=true;if(exclude.has(key))continue;
            const proximity=(distanceSquared(s.lab,pair.secondary)+distanceSquared(a.lab,pair.accent))/2,previous=candidates.get(key);
            if(previous&&(previous.scores.targetDistance<proximity||(previous.scores.targetDistance===proximity&&compare(previous.relationship,pair.relationship)<=0)))continue;
            const f=trustedPaletteFeatures(p);
            const feeling=rules.feelingColourWeight*p.reduce((sum,c,i)=>sum+c.feelings[r.feeling]*rules.areaFractions[i]!,0)+rules.feelingRelationshipWeight*termsScore(f,rules.feelings[r.feeling].palette);
            const eraFit=era?p.reduce((sum,c,i)=>sum+Math.exp(-.5*distanceSquared(c.lab,era.targets[i]!.lab)/rules.era.distanceSigma**2),0)/3:null;
            const seasonal=r.seasonal?trustedSeasonal(p,r.seasonal,f):null,w=rules.generation.weights;
            const aggregate=(w.feeling*feeling+(eraFit===null?0:w.era*eraFit)+(seasonal===null?0:w.seasonal*seasonal))/(w.feeling+(eraFit===null?0:w.era)+(seasonal===null?0:w.seasonal));
            candidates.set(key,{p,key,scores:{feeling,era:eraFit,seasonal,aggregate,targetDistance:proximity},relationship:pair.relationship,era});
          }
        }
        if(!candidates.size)continue;
        const sorted=[...candidates.values()].sort((a,b)=>b.scores.aggregate-a.scores.aggregate||a.scores.targetDistance-b.scores.targetDistance||compare(a.key,b.key));
        const best=sorted[0]!.scores.aggregate,eligible=sorted.filter(c=>c.scores.aggregate>=best-rules.generation.scoreWindow),weights=eligible.map(c=>Math.exp((c.scores.aggregate-best)/rules.generation.temperature));
        let sample=random()*weights.reduce((s,w)=>s+w,0),selected=eligible[eligible.length-1]!;
        for(let i=0;i<eligible.length;i++){sample-=weights[i]!;if(sample<0){selected=eligible[i]!;break;}}
        const swatches=selected.p.map((c,i)=>({...((i===0&&pinned)?pinned.alias:c.aliases[0]!),category:c.category,oklch:{l:c.L,c:c.c,h:c.h},role:paletteRoles[i]!})) as unknown as Triple<PaletteSwatch>;
        return {status:'ok',swatches,key:selected.key,seed:r.seed,inputs:r,scores:selected.scores,relationship:selected.relationship,eraVisualCue:r.eraSetting?directionById(r.eraSetting).visualCue:null,eraTargets:selected.era,versions:{...index.versions},candidateCount:candidates.size,widened:pass===1};
      }
      return {status:hadViable?'exhausted':'no-match',seed:r.seed,inputs:r,versions:{...index.versions},widened:true};
    }
  };
}
