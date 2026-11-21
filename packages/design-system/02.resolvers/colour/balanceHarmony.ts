import {maximumSrgbChroma} from './colourMetrics.js';
import type {BalanceMode,HarmonyOklch} from './harmony.types.js';
/** Common-chroma ceiling, preserving every requested L/h. Exact source is exempt. */
export function balanceHarmony(values:readonly HarmonyOklch[],sourceIndex:number,mode:BalanceMode):readonly HarmonyOklch[] {
  if(mode==='none')return values;
  const ceiling=Math.min(...values.map(v=>v.h===null?0:Math.min(v.c,maximumSrgbChroma(v.l,v.h))));
  return values.map((v,i)=>i===sourceIndex?v:{...v,c:Math.min(v.c,ceiling)});
}
