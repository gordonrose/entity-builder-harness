import {hexColour} from '../../01.tokens/schema/colour.schema.js';
import {convertColourMetrics} from './colourMetrics.js';
import {harmonyDefaults,harmonyTypes,isHueHarmony,resolveHarmonyOptions} from './harmony.config.js';
import {harmonyOffsets,harmonyWheelMapping,normalizeHarmonyHue} from './harmonyGeometry.js';
import {balanceHarmony} from './balanceHarmony.js';
import {mapHarmonyColour,sourceHarmonyColour} from './mapHarmonyColour.js';
import {generateTonalHarmony} from './generateTonalHarmony.js';
import type {HarmonyColour,HarmonyOperation,HarmonyOptions,HarmonyResult,HarmonyType} from './harmony.types.js';

export function generateHarmony(sourceHex:string,type:HarmonyType,options:HarmonyOptions={}):HarmonyResult {
  hexColour(sourceHex); // Validate without replacing the caller's exact spelling.
  const settings=resolveHarmonyOptions(type,options),source=convertColourMetrics(sourceHex).oklch;
  const sourceHueUsable=source.h!==null&&source.c>=settings.meaningfulHueChroma;
  const base={version:harmonyDefaults.version,type,wheel:settings.wheel,balance:settings.balance,sourceHex,sourceHueUsable,requestedCount:settings.steps};
  const failure=(status:'undefinedHue'|'unsupportedWheel'|'insufficientDistinctColours',reason:string):HarmonyResult=>Object.freeze({...base,status,colours:Object.freeze([]) as readonly [],reason});
  let colours:readonly HarmonyColour[],unavailableOperations:readonly HarmonyOperation[]=[];
  if(isHueHarmony(type)){
    const wheel=harmonyWheelMapping(settings.wheel!);
    if(!wheel)return failure('unsupportedWheel','RYB generation needs a validated invertible wheel mapping; classification anchors are not a substitute.');
    if(!sourceHueUsable)return failure('undefinedHue','Source hue is undefined or below the configured meaningful-chroma threshold.');
    const offsets=harmonyOffsets(type,settings.angle),sourceIndex=offsets.indexOf(0);
    const requested=offsets.map(offset=>({...source,h:normalizeHarmonyHue(wheel.fromWheel(wheel.toWheel(source.h!)+offset))}));
    const balanced=balanceHarmony(requested,sourceIndex,settings.balance);
    colours=requested.map((value,i)=>i===sourceIndex?sourceHarmonyColour(sourceHex,source,0):mapHarmonyColour(value,balanced[i]!,'hueRotation',offsets[i]!));
  }else{
    const generated=generateTonalHarmony(sourceHarmonyColour(sourceHex,source,null),type,settings,sourceHueUsable);
    if(generated.colours.length!==settings.steps)return failure('insufficientDistinctColours','The requested count cannot be represented uniquely by the bounded sRGB candidate pool within these ranges.');
    colours=generated.colours;unavailableOperations=generated.unavailableOperations;
  }
  return Object.freeze({...base,status:'ok',colours:Object.freeze(colours),distinctHexCount:new Set(colours.map(c=>c.hex.toUpperCase())).size,unavailableOperations:Object.freeze(unavailableOperations)});
}
/** Always returns ten results; achromatic inputs retain explicit wheel failures. */
export function generateAllHarmonies(sourceHex:string):readonly HarmonyResult[] {
  return Object.freeze(harmonyTypes.map(type=>generateHarmony(sourceHex,type)));
}
