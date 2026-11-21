import {ColourInputError, colourRecord, convertColourMetrics, type ColourMetrics} from '@kanbien/design-system/colour';
import {colourClassificationConfig, hueFamilyIds, toneIds, temperatureIds, styleIds, type Band, type ColourClassificationConfig, type MembershipRule} from './classification-config.js';

type Scores<K extends string> = Readonly<Record<K, number>>;
export interface ColourClassification extends ColourMetrics {
  readonly version: string;
  readonly hueFamily: Scores<typeof hueFamilyIds[number]>;
  readonly tone: Scores<typeof toneIds[number]>;
  readonly temperature: Scores<typeof temperatureIds[number]>;
  readonly style: Scores<typeof styleIds[number]>;
}
const clamp = (n:number) => Math.max(0,Math.min(1,n));
/** Cubic smoothstep has zero slope at either end. */
export function smoothMembership(value:number, low:number, high:number):number {
  const t=clamp((value-low)/(high-low)); return t*t*(3-2*t);
}
function band(value:number, [a,b,c,d]:Band):number {
  if(value<a || value>d)return 0;
  return (a===b?1:smoothMembership(value,a,b))*(c===d?1:1-smoothMembership(value,c,d));
}
function weights(h:number|null, config:ColourClassificationConfig):number[] {
  const result=hueFamilyIds.map(()=>0);
  if(h===null)return result;
  const anchors=config.wheel.hslAnchors;
  const hue=((h%360)+360)%360;
  let index=-1;
  for(let i=0;i<anchors.length;i++)if(anchors[i]!<=hue)index=i;
  if(index<0)index=11;
  const start=anchors[index]!,end=index===11?anchors[0]!+360:anchors[index+1]!;
  const t=smoothMembership(hue<start?hue+360:hue,start,end);
  result[index]=1-t;result[(index+1)%12]=t;return result;
}
const scoreMap = <K extends string>(ids:readonly K[], values:readonly number[]):Scores<K> => Object.freeze(Object.fromEntries(ids.map((id,i)=>[id,clamp(values[i]!)]))) as Scores<K>;

/** Validate and detach configuration once, then reuse the pure classifier. */
export function createColourClassifier(raw:ColourClassificationConfig=colourClassificationConfig):(hex:string)=>ColourClassification {
  const config=structuredClone(raw);
  const fail=()=>{throw new ColourInputError();};
  colourRecord(config,['version','wheel','tone','temperature','style','precision']);
  colourRecord(config.wheel,['description','hslAnchors','chromatic']);
  colourRecord(config.temperature,['description','neutral','nearNeutral','chromatic','warmWeights']);
  colourRecord(config.precision,['decimals','hueDecimals']);
  if(!/^\d+\.\d+\.\d+$/.test(config.version) || ![config.wheel.description,config.temperature.description].every(v=>typeof v==='string'&&v.length>0))fail();
  const range=(values:readonly number[],length:number,max:number,strict=false)=>{
    if(!Array.isArray(values)||values.length!==length||values.some((v,i)=>!Number.isFinite(v)||v<0||v>max||(i>0&&(strict?v<=values[i-1]!:v<values[i-1]!))))fail();
  };
  range(config.wheel.hslAnchors,12,359.999,true);
  range(config.wheel.chromatic,2,.5,true);range(config.temperature.chromatic,2,.5,true);
  range(config.temperature.neutral,4,.5);range(config.temperature.nearNeutral,4,.5);
  const validateWeights=(v:readonly number[])=>{if(!Array.isArray(v)||v.length!==12||v.some(n=>!Number.isFinite(n)||n<0||n>1))fail();};
  validateWeights(config.temperature.warmWeights);
  for(const n of Object.values(config.precision))if(!Number.isInteger(n)||n<4||n>8)fail();
  for(const [rules,ids] of [[config.tone,toneIds],[config.style,styleIds]] as const){
    colourRecord(rules,[...ids]);
    for(const rule of Object.values(rules) as MembershipRule[]){
      colourRecord(rule,['description','gates',...('hueWeights' in rule?['hueWeights']:[]),...('hueLightness' in rule?['hueLightness']:[])]);
      if(typeof rule.description!=='string'||!rule.description||!Array.isArray(rule.gates)||!rule.gates.length||rule.gates.length>6)fail();
      for(const gate of rule.gates){colourRecord(gate,['metric','band']);if(!['l','c','relativeChroma','whiteness'].includes(gate.metric))fail();range(gate.band,4,gate.metric==='c'?.5:1);}
      if(rule.hueWeights!==undefined)validateWeights(rule.hueWeights);
      if(rule.hueLightness!==undefined){if(!Array.isArray(rule.hueLightness)||rule.hueLightness.length!==12)fail();for(const b of rule.hueLightness)range(b,4,1);}
    }
  }
  const round=(n:number,digits=config.precision.decimals)=>Number(n.toFixed(digits));
  return (hex:string) => {
    const metrics=convertColourMetrics(hex), {l,c}=metrics.oklch;
    const hueWeights=weights(metrics.hsl.h,config), chromatic=smoothMembership(c,...config.wheel.chromatic);
    const values={l,c,relativeChroma:metrics.relativeChroma,whiteness:metrics.hwb.w/100};
    const score=(rule:MembershipRule)=>{
      let result=rule.gates.reduce((v,g)=>v*band(values[g.metric],g.band),1);
      if(rule.hueWeights||rule.hueLightness) result*=chromatic*hueWeights.reduce((sum,w,i)=>sum+w*(rule.hueWeights?.[i]??1)*(rule.hueLightness?band(l,rule.hueLightness[i]!):1),0);
      return round(clamp(result));
    };
    const warm=hueWeights.reduce((sum,w,i)=>sum+w*config.temperature.warmWeights[i]!,0);
    const temperatureStrength=smoothMembership(c,...config.temperature.chromatic);
    const rounded=(value:Record<string,number|null>)=>Object.freeze(Object.fromEntries(Object.entries(value).map(([k,v])=>[k,v===null?null:k==='h'?round(v,config.precision.hueDecimals)%360:round(v)])));
    return Object.freeze({version:config.version,
      srgb:rounded(metrics.srgb),oklch:rounded(metrics.oklch),hwb:rounded(metrics.hwb),hsl:rounded(metrics.hsl),
      relativeChroma:round(metrics.relativeChroma),maxChroma:round(metrics.maxChroma),luminance:round(metrics.luminance),
      hueFamily:scoreMap(hueFamilyIds,hueWeights.map(w=>round(w*chromatic))),
      tone:scoreMap(toneIds,toneIds.map(id=>score(config.tone[id]))),
      temperature:scoreMap(temperatureIds,[warm*temperatureStrength,(1-warm)*temperatureStrength,band(c,config.temperature.nearNeutral),band(c,config.temperature.neutral)].map(v=>round(v))),
      style:scoreMap(styleIds,styleIds.map(id=>score(config.style[id]))),
    }) as unknown as ColourClassification;
  };
}
export const classifyColour=createColourClassifier();

/** Structural validation of precomputed metadata; does not rerun the classifier. */
export function validateColourClassification(raw:unknown):ColourClassification {
  const v=colourRecord(raw,['version','srgb','oklch','hwb','hsl','relativeChroma','maxChroma','luminance','hueFamily','tone','temperature','style']);
  if(v.version!==colourClassificationConfig.version)throw new ColourInputError();
  const number=(n:unknown,max:number)=>{if(typeof n!=='number'||!Number.isFinite(n)||n<0||n>max)throw new ColourInputError();return n;};
  const group=(raw:unknown,limits:Record<string,number>,hue=false)=>{
    const p=colourRecord(raw,Object.keys(limits)); const result:Record<string,number|null>={};
    for(const [k,max] of Object.entries(limits)){if(hue&&k==='h'){if(p[k]!==null&&(typeof p[k]!=='number'||!Number.isFinite(p[k])||p[k]<0||p[k]>=360))throw new ColourInputError();result[k]=p[k] as number|null;}else result[k]=number(p[k],max);}
    return Object.freeze(result);
  };
  const scores=(raw:unknown,keys:readonly string[])=>group(raw,Object.fromEntries(keys.map(k=>[k,1])));
  const oklch=group(v.oklch,{l:1,c:.5,h:360},true),hwb=group(v.hwb,{h:360,w:100,b:100},true),hsl=group(v.hsl,{h:360,s:1,l:1},true);
  if((hwb.w!+hwb.b!)>100.000002 || ((oklch.c===0)!==(oklch.h===null)) || ((hsl.s===0)!==(hsl.h===null)) || hsl.h!==hwb.h)throw new ColourInputError();
  return Object.freeze({version:v.version,srgb:group(v.srgb,{r:1,g:1,b:1}),oklch,hwb,hsl,
    relativeChroma:number(v.relativeChroma,1),maxChroma:number(v.maxChroma,.5),luminance:number(v.luminance,1),
    hueFamily:scores(v.hueFamily,hueFamilyIds),tone:scores(v.tone,toneIds),temperature:scores(v.temperature,temperatureIds),style:scores(v.style,styleIds)}) as unknown as ColourClassification;
}
