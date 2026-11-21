import {colourRecord} from '../../01.tokens/schema/colour.schema.js';
import {colourMetricPrecision,meaningfulColourChroma} from './colourMetrics.js';
import {HarmonyInputError,type HarmonyType,type HarmonyOptions} from './harmony.types.js';

export const harmonyTypes = Object.freeze(['complementary','analogous','triadic','splitComplementary','squareTetradic','rectangularTetradic','doubleSplitComplementary','monochromatic','tonalScale','neutralAccent'] as const);
export const harmonyDefaults = Object.freeze({
  version:'oklch-harmony-v1',wheel:'oklch',balance:'none',meaningfulHueChroma:meaningfulColourChroma,
  analogousAngle:30,splitComplementaryAngle:30,rectangularTetradicAngle:60,doubleSplitComplementaryAngle:15,
  monochromaticSteps:5,tonalScaleSteps:9,neutralAccentSteps:5,maximumSteps:32,
  lightnessRange:Object.freeze([.08,.96] as const),
  lightNeutralRange:Object.freeze([.82,.98] as const),darkNeutralRange:Object.freeze([.08,.24] as const),
  neutralChroma:0,neutralChromaThreshold:.02,maximumNeutralChroma:.05,
  candidateSamples:512,neutralCorrectionIterations:24,orderTolerance:1e-9,
  minimumHueSeparation:1e-6,
  tonalOperations:Object.freeze(['tint','shade','tone'] as const),
} as const);
export interface ResolvedHarmonyOptions {
  wheel:'oklch'|'ryb'|null;balance:'none'|'perceptual';angle:number|null;steps:number;
  lightnessRange:readonly [number,number];explicitLightness:boolean;
  chromaRange:readonly [number,number]|null;meaningfulHueChroma:number;
  neutralChroma:number;neutralChromaThreshold:number;toneLightness:number|null;
}
export function isHueHarmony(type:HarmonyType):boolean {return harmonyTypes.indexOf(type)<7;}
export function resolveHarmonyOptions(type:HarmonyType,raw:HarmonyOptions):ResolvedHarmonyOptions {
  if(!harmonyTypes.includes(type))throw new HarmonyInputError('type');
  if(typeof raw!=='object'||raw===null||Array.isArray(raw))throw new HarmonyInputError('options');
  const hue=isHueHarmony(type),angleType=['analogous','splitComplementary','rectangularTetradic','doubleSplitComplementary'].includes(type);
  const allowed = ['meaningfulHueChroma', 'balance'];
  if (hue) {allowed.push('wheel'); if (angleType) allowed.push('angle');}
  else {
    allowed.push('steps', 'lightnessRange');
    if (type === 'neutralAccent') allowed.push('neutralMode', 'neutralChroma', 'neutralChromaThreshold');
    else {allowed.push('chromaRange'); if (type === 'tonalScale') allowed.push('toneLightness');}
  }
  try{colourRecord(raw,Object.keys(raw));}catch{throw new HarmonyInputError('options');}
  if(Object.keys(raw).some(k=>!allowed.includes(k)||(raw as Record<string,unknown>)[k]===undefined||(raw as Record<string,unknown>)[k]===null))throw new HarmonyInputError('options');
  const number=(value:unknown,min:number,max:number,reason:'options'|'angle'|'steps'|'range'='options')=>{
    if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max)throw new HarmonyInputError(reason);return value;
  };
  const range=(value:unknown,max:number,strict:boolean):readonly [number,number]=>{
    if(!Array.isArray(value)||value.length!==2)throw new HarmonyInputError('range');
    const lo=number(value[0],0,max,'range'),hi=number(value[1],0,max,'range');
    if(strict?lo>=hi:lo>hi)throw new HarmonyInputError('range');return Object.freeze([lo,hi]);
  };
  if(raw.wheel!==undefined&&!['oklch','ryb'].includes(raw.wheel))throw new HarmonyInputError('options');
  if(raw.balance!==undefined&&!['none','perceptual'].includes(raw.balance))throw new HarmonyInputError('options');
  if(!hue&&raw.balance==='perceptual')throw new HarmonyInputError('options');
  if(raw.neutralMode!==undefined&&!['light','dark'].includes(raw.neutralMode))throw new HarmonyInputError('options');
  const defaultAngle=type==='analogous'?harmonyDefaults.analogousAngle:type==='splitComplementary'?harmonyDefaults.splitComplementaryAngle:type==='rectangularTetradic'?harmonyDefaults.rectangularTetradicAngle:harmonyDefaults.doubleSplitComplementaryAngle;
  const angle=angleType?number(raw.angle??defaultAngle,0,type==='doubleSplitComplementary'?90:180,'angle'):null;
  if(angle!==null&&(angle===0||angle===(type==='doubleSplitComplementary'?90:180)))throw new HarmonyInputError('angle');
  const steps=hue?(type==='complementary'?2:['analogous','triadic','splitComplementary'].includes(type)?3:4):number(raw.steps??(type==='tonalScale'?harmonyDefaults.tonalScaleSteps:type==='neutralAccent'?harmonyDefaults.neutralAccentSteps:harmonyDefaults.monochromaticSteps),type==='tonalScale'?4:2,harmonyDefaults.maximumSteps,'steps');
  if(!Number.isInteger(steps))throw new HarmonyInputError('steps');
  const lightnessRange=range(raw.lightnessRange??(type==='neutralAccent'?(raw.neutralMode==='dark'?harmonyDefaults.darkNeutralRange:harmonyDefaults.lightNeutralRange):harmonyDefaults.lightnessRange),1,true);
  const neutralChromaThreshold=number(raw.neutralChromaThreshold??harmonyDefaults.neutralChromaThreshold,0,harmonyDefaults.maximumNeutralChroma);
  return {wheel:hue?raw.wheel??harmonyDefaults.wheel:null,balance:raw.balance??harmonyDefaults.balance,angle,steps,
    lightnessRange,explicitLightness:raw.lightnessRange!==undefined,chromaRange:raw.chromaRange===undefined?null:range(raw.chromaRange,.4,false),
    meaningfulHueChroma:number(raw.meaningfulHueChroma??harmonyDefaults.meaningfulHueChroma,colourMetricPrecision.achromaticChroma,.1),
    neutralChroma:number(raw.neutralChroma??harmonyDefaults.neutralChroma,0,neutralChromaThreshold),neutralChromaThreshold,
    toneLightness:raw.toneLightness===undefined?null:number(raw.toneLightness,0,1)};
}
