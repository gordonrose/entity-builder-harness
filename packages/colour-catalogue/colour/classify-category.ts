import {ColourInputError,colourRecord,convertColourMetrics,type ColourMetrics} from '@kanbien/design-system/colour';
import {categoryConfig as cfg,namedColourCategories,type NamedColourCategory} from './category-config.js';
export interface CategoryClassification {
  readonly category:NamedColourCategory;
  readonly categoryScores:Readonly<Record<NamedColourCategory,number>>;
  readonly categoryMargin:number;
}
const round=(v:number)=>Number(Math.max(0,Math.min(1,v)).toFixed(cfg.precision));
const rise=(x:number,a:number,b:number)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const band=(x:number,[a,b,c,d]:readonly [number,number,number,number])=>rise(x,a,b)*(1-rise(x,c,d));
const hueBand=(h:number|null,limits:readonly [number,number,number,number])=>h===null?0:Math.max(...[h-360,h,h+360].map(v=>band(v,limits)));

function neutralLimits(l:number):[number,number]{
  for(let i=1;i<cfg.neutrality.length;i++){
    const a=cfg.neutrality[i-1]!,b=cfg.neutrality[i]!;
    if(l<=b[0]){const t=rise(l,a[0],b[0]);return [a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
  }
  const last=cfg.neutrality[cfg.neutrality.length-1]!;return [last[1],last[2]];
}
function hueScores(h:number|null):number[]{
  if(h===null)return [0,0,0,0,0,0];
  const knots=cfg.hueKnots;let index=knots.length-1;
  for(let i=0;i<knots.length;i++)if(knots[i]![0]<=h)index=i;
  const a=knots[index]!,b=knots[(index+1)%knots.length]!;
  const t=rise(h<a[0]?h+360:h,a[0],b[0]<=a[0]?b[0]+360:b[0]);
  return a.slice(1).map((v,i)=>v+(b[i+1]!-v)*t);
}

/** Stable existing-ID order resolves exact rounded-score ties. No sum-to-one step. */
export function selectColourCategory(raw:unknown):CategoryClassification {
  const record=colourRecord(raw,namedColourCategories);
  const scores=Object.fromEntries(namedColourCategories.map(id=>{
    const n=record[id];if(typeof n!=='number'||!Number.isFinite(n)||n<0||n>1)throw new ColourInputError();
    return [id,round(n)];
  })) as Record<NamedColourCategory,number>;
  const ordered=[...namedColourCategories].sort((a,b)=>scores[b]-scores[a]);
  return Object.freeze({category:ordered[0]!,categoryScores:Object.freeze(scores),categoryMargin:round(scores[ordered[0]!]!-scores[ordered[1]!]!)});
}

/** Independent of catalogue names, data and UI. Input is a validated six-digit HEX. */
export function classifyColourCategory(hex:string):CategoryClassification {
  const m=convertColourMetrics(hex);return fromMetrics(m);
}
function fromMetrics({oklch:{l,c,h},relativeChroma}:ColourMetrics):CategoryClassification {
  const neutrality=1-rise(c,...neutralLimits(l));
  const black=(1-rise(l,...cfg.black))*(neutrality+(1-neutrality)*(1-rise(l,...cfg.blackTint)));
  const white=rise(l,...cfg.white)*neutrality;
  const grey=neutrality*rise(l,...cfg.black)*(1-rise(l,...cfg.white));
  const strength=(1-neutrality)*rise(c,...cfg.chromaticChroma)*rise(l,...cfg.chromaticLightness)*(cfg.relativeChromaFloor+(1-cfg.relativeChromaFloor)*relativeChroma);
  const base=hueScores(h);
  const pink=hueBand(h,cfg.pinkHue)*Math.max(rise(l,...cfg.pinkLightness),hueBand(h,cfg.magentaHue)*rise(l,...cfg.magentaLightness)*rise(c,...cfg.magentaChroma));
  const brown=hueBand(h,cfg.brownHue)*Math.max((1-rise(l,...cfg.brownLightness))*(1-rise(c,...cfg.brownChroma)),band(l,cfg.beigeLightness)*band(c,cfg.beigeChroma));
  const olive=hueBand(h,cfg.oliveHue)*(1-rise(l,...cfg.oliveLightness))*band(c,cfg.oliveChroma);
  return selectColourCategory({
    red:strength*base[0]!*(1-cfg.competition.pink*pink)*(1-cfg.competition.brown*brown),
    blue:strength*base[4]!,green:strength*Math.max(base[3]!,olive),pink:strength*pink,
    purple:strength*base[5]!*(1-cfg.competition.pink*pink),
    orange:strength*base[1]!*(1-cfg.competition.brown*brown),
    yellow:strength*base[2]!*(1-cfg.competition.brown*brown)*(1-cfg.competition.olive*olive),
    brown:strength*brown,grey,black,white,
  });
}
