import {harmonyDefaults,type ResolvedHarmonyOptions} from './harmony.config.js';
import {HarmonyInputError,type HarmonyColour,type HarmonyOperation,type HarmonyType} from './harmony.types.js';
import {mapHarmonyColour} from './mapHarmonyColour.js';

const key=(colour:HarmonyColour)=>colour.hex.toUpperCase();
const distance=(a:HarmonyColour,b:HarmonyColour)=>Math.hypot(a.actualOklch.l-b.actualOklch.l,a.actualOklch.c-b.actualOklch.c);
/** Stable farthest-point sampling of a bounded, deterministic quantised pool. */
function pick(pool:readonly HarmonyColour[],selected:readonly HarmonyColour[],lightnessOnly=false):HarmonyColour|undefined {
  const seen=new Set(selected.map(key));let best:HarmonyColour|undefined,bestDistance=-1;
  for(const colour of pool){
    if(seen.has(key(colour)))continue;
    const gap=selected.length?Math.min(...selected.map(s=>lightnessOnly?Math.abs(s.actualOklch.l-colour.actualOklch.l):distance(s,colour))):1;
    if(gap>bestDistance&&(!lightnessOnly||gap>harmonyDefaults.orderTolerance)){bestDistance=gap;best=colour;}
  }
  return best;
}
export function generateTonalHarmony(source:HarmonyColour,type:HarmonyType,options:ResolvedHarmonyOptions,hueUsable:boolean):{colours:HarmonyColour[];unavailableOperations:HarmonyOperation[]} {
  const {l,c,h}=source.actualOklch;
  let [low,high]=options.lightnessRange;
  if(type!=='neutralAccent'){
    if(options.explicitLightness&&(l<low||l>high))throw new HarmonyInputError('range');
    if(!options.explicitLightness){low=Math.min(low,l);high=Math.max(high,l);}
  }
  const [minChroma,maxChroma]=options.chromaRange??[0,c];
  if(type!=='neutralAccent'&&(minChroma>c||(!hueUsable&&minChroma>0)))throw new HarmonyInputError('range');
  const hue=hueUsable?h:null;
  const chroma=(n:number)=>hue===null?0:Math.max(minChroma,Math.min(maxChroma,n));
  const make=(L:number,C:number,operation:HarmonyOperation,limit?:number)=>{
    const requested={l:L,c:C,h:C===0?null:hue};
    return mapHarmonyColour(requested,requested,operation,null,limit);
  };
  const samples=harmonyDefaults.candidateSamples;
  if(type==='monochromatic'||type==='neutralAccent'){
    const pool:HarmonyColour[]=[];
    for(let i=0;i<=samples;i++){
      const L=high-(high-low)*i/samples;
      // Triangular chroma envelope, peaking at the exact source lightness.
      const strength=L>=l?(high===l?1:(high-L)/(high-l)):(l===low?1:(L-low)/(l-low));
      const C=type==='neutralAccent'?(hue===null?0:options.neutralChroma):chroma(minChroma+(maxChroma-minChroma)*strength);
      pool.push(make(L,C,type==='neutralAccent'?'neutral':'monochromatic',type==='neutralAccent'?options.neutralChromaThreshold:undefined));
    }
    const selected=[source];
    // With room for source plus both ends, retain the full light-to-dark span.
    if(type==='monochromatic'&&options.steps>=3){
      for(const endpoint of [pool[0]!,pool.at(-1)!]){
        if(selected.every(s=>key(s)!==key(endpoint)&&Math.abs(s.actualOklch.l-endpoint.actualOklch.l)>harmonyDefaults.orderTolerance))selected.push(endpoint);
      }
    }
    while(selected.length<options.steps){const next=pick(pool,selected,true);if(!next)break;selected.push(next);}
    if(type==='monochromatic')selected.sort((a,b)=>b.actualOklch.l-a.actualOklch.l);
    else {const neutrals=selected.slice(1).sort((a,b)=>b.actualOklch.l-a.actualOklch.l);selected.splice(0,selected.length,...neutrals,source);}
    return {colours:selected,unavailableOperations:[]};
  }
  const toneLightness=options.toneLightness??l;
  if(toneLightness<low||toneLightness>high)throw new HarmonyInputError('range');
  const pools={tint:[] as HarmonyColour[],shade:[] as HarmonyColour[],tone:[] as HarmonyColour[]};
  for(let i=1;i<=samples;i++){
    const t=i/samples,C=chroma(c+(minChroma-c)*t);
    for(const operation of harmonyDefaults.tonalOperations){
      const L=operation==='tint'?l+(high-l)*t:operation==='shade'?l+(low-l)*t:l+(toneLightness-l)*t;
      const colour=make(L,C,operation),actual=colour.actualOklch;
      // Quantised colour must actually perform its named operation.
      if(key(colour)!==key(source)&&(operation==='tint'?actual.l>l+harmonyDefaults.orderTolerance:operation==='shade'?actual.l<l-harmonyDefaults.orderTolerance:actual.c<c-harmonyDefaults.orderTolerance))pools[operation].push(colour);
    }
  }
  const unavailableOperations=harmonyDefaults.tonalOperations.filter(op=>!pools[op].length);
  const selected=[source];
  while(selected.length<options.steps){
    let added=false;
    for(const operation of harmonyDefaults.tonalOperations){
      if(selected.length===options.steps)break;
      const next=pick(pools[operation],selected);
      if(next){selected.push(next);added=true;}
    }
    if(!added)break;
  }
  return {colours:selected,unavailableOperations:[...unavailableOperations]};
}
