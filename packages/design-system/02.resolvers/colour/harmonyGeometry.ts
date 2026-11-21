import {HarmonyInputError,type HarmonyType,type HarmonyWheel,type HarmonyWheelMapping} from './harmony.types.js';
import {harmonyDefaults} from './harmony.config.js';
export const normalizeHarmonyHue=(h:number)=>((h%360)+360)%360;
const oklchWheel:HarmonyWheelMapping=Object.freeze({id:'oklch',toWheel:normalizeHarmonyHue,fromWheel:normalizeHarmonyHue});
export function harmonyWheelMapping(wheel:HarmonyWheel):HarmonyWheelMapping|null {return wheel==='oklch'?oklchWheel:null;}
/** Geometry only: no colour conversion, balancing, gamut or catalogue access. */
export function harmonyOffsets(type:HarmonyType,angle:number|null):readonly number[] {
  const a=angle??0;
  const offsets=type==='complementary'?[0,180]:type==='analogous'?[-a,0,a]:type==='triadic'?[0,120,240]:
    type==='splitComplementary'?[0,180-a,180+a]:type==='squareTetradic'?[0,90,180,270]:
    type==='rectangularTetradic'?[0,a,180,180+a]:[-a,a,180-a,180+a];
  const normalized=offsets.map(normalizeHarmonyHue);
  if(normalized.some((h,i)=>normalized.slice(i+1).some(other=>Math.min(Math.abs(h-other),360-Math.abs(h-other))<harmonyDefaults.minimumHueSeparation)))throw new HarmonyInputError('angle');
  return normalized;
}
