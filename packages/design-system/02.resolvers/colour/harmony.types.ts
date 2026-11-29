import type {ColourMetrics} from './colourMetrics.js';

export type HarmonyType = 'complementary'|'analogous'|'triadic'|'splitComplementary'|'squareTetradic'|'rectangularTetradic'|'doubleSplitComplementary'|'monochromatic'|'tonalScale'|'neutralAccent';
export type HarmonyWheel = 'oklch'|'ryb';
export type BalanceMode = 'none'|'perceptual';
export type HarmonyOklch = ColourMetrics['oklch'];
export type HarmonyOperation = 'source'|'hueRotation'|'monochromatic'|'tint'|'shade'|'tone'|'neutral';
export interface HarmonyOptions {
  readonly wheel?:HarmonyWheel;
  readonly balance?:BalanceMode;
  readonly angle?:number;
  readonly steps?:number;
  readonly lightnessRange?:readonly [number,number];
  readonly chromaRange?:readonly [number,number];
  readonly meaningfulHueChroma?:number;
  readonly neutralMode?:'light'|'dark';
  readonly neutralChroma?:number;
  readonly neutralChromaThreshold?:number;
  readonly toneLightness?:number;
}
export interface HarmonyColour {
  readonly hex:string;
  readonly role:'source'|'generated';
  readonly operation:HarmonyOperation;
  /** Normalized wheel offset; null for strategies without wheel geometry. */
  readonly hueOffset:number|null;
  readonly requestedOklch:HarmonyOklch;
  readonly balancedOklch:HarmonyOklch;
  readonly actualOklch:HarmonyOklch;
  readonly gamutAdjusted:boolean;
  readonly balanceAdjusted:boolean;
  readonly quantisationAdjusted:boolean;
}
interface HarmonyResultBase {
  readonly version:'oklch-harmony-v1';
  readonly type:HarmonyType;
  readonly wheel:HarmonyWheel|null;
  readonly balance:BalanceMode;
  readonly sourceHex:string;
  readonly sourceHueUsable:boolean;
  readonly requestedCount:number;
}
export type HarmonyResult = HarmonyResultBase & (
  {readonly status:'ok';readonly colours:readonly HarmonyColour[];readonly distinctHexCount:number;readonly unavailableOperations:readonly HarmonyOperation[]}
  | {readonly status:'undefinedHue'|'unsupportedWheel'|'insufficientDistinctColours';readonly colours:readonly [];readonly reason:string}
);
export class HarmonyInputError extends Error {
  readonly code='colour.harmony.invalid';
  constructor(readonly reason:'type'|'options'|'angle'|'steps'|'range') {
    super('Invalid colour harmony configuration.');this.name='HarmonyInputError';
  }
}
/** A future RYB implementation needs a versioned, reference-tested inverse pair. */
export interface HarmonyWheelMapping {
  readonly id:HarmonyWheel;
  readonly toWheel:(oklchHue:number)=>number;
  readonly fromWheel:(wheelHue:number)=>number;
}
