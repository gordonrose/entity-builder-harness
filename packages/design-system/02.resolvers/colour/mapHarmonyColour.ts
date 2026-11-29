import {toSrgbHex} from './convertColour.js';
import {convertColourMetrics} from './colourMetrics.js';
import {harmonyDefaults} from './harmony.config.js';
import type {HarmonyColour,HarmonyOklch,HarmonyOperation} from './harmony.types.js';

export function sourceHarmonyColour(hex:string,oklch:HarmonyOklch,hueOffset:number|null):HarmonyColour {
  return Object.freeze({hex,role:'source',operation:'source',hueOffset,requestedOklch:oklch,balancedOklch:oklch,actualOklch:oklch,gamutAdjusted:false,balanceAdjusted:false,quantisationAdjusted:false});
}
/** Reuse the existing mapper; measure metadata from the final quantised HEX. */
export function mapHarmonyColour(requested:HarmonyOklch,balanced:HarmonyOklch,operation:HarmonyOperation,hueOffset:number|null,neutralLimit?:number):HarmonyColour {
  const map=(c:number)=>toSrgbHex({l:balanced.l,c,h:balanced.h??0});
  let output=map(balanced.c),actual=convertColourMetrics(output.hex).oklch,quantisationAdjusted=false;
  const gamutAdjusted=output.gamutReduced;
  // 8-bit quantisation can slightly raise chroma; enforce a neutral ceiling on
  // the actual colour, not merely the pre-quantised request. Never clip RGB.
  if(neutralLimit!==undefined&&actual.c>neutralLimit){
    quantisationAdjusted=true;
    let low=0,high=balanced.c,best=map(0);
    for(let i=0;i<harmonyDefaults.neutralCorrectionIterations;i++){
      const c=(low+high)/2,candidate=map(c);
      if(convertColourMetrics(candidate.hex).oklch.c<=neutralLimit){low=c;best=candidate;}else high=c;
    }
    output=best;actual=convertColourMetrics(output.hex).oklch;
  }
  return Object.freeze({hex:output.hex,role:'generated',operation,hueOffset,
    requestedOklch:Object.freeze({...requested}),balancedOklch:Object.freeze({...balanced}),actualOklch:actual,
    gamutAdjusted:gamutAdjusted||output.gamutReduced,balanceAdjusted:requested.l!==balanced.l||requested.c!==balanced.c||requested.h!==balanced.h,quantisationAdjusted});
}
