import type {HexColour} from "../../01.tokens/colour-roles.js";
import type {LegacyColourPolicy, ColourSelection} from "../../01.tokens/schema/colour.schema.js";
import {toOklch, toSrgbHex} from "./convertColour.js";
export const colourStops = [50,100,200,300,400,500,600,700,800,900,950] as const;
const lightness = [.99,.96,.92,.86,.78,.68,.58,.48,.38,.28,.18];
export const colourFamilyNames = ["primary","secondary","accent","neutral","tinted-neutral","success","warning","error","info"] as const;
export type ColourFamily = (typeof colourFamilyNames)[number];
export interface ColourSwatch {readonly stop: number; readonly hex: HexColour; readonly gamutReduced: boolean}
export function generateFamilies(selection: ColourSelection, policy: LegacyColourPolicy) {
  const seed = toOklch(selection.primary), second = selection.secondary ? toOklch(selection.secondary) : null;
  const hue = seed.c < .005 ? policy.referenceHue : seed.h;
  const secondaryHue = second && second.c >= .005 ? second.h : (hue + policy.secondaryHueOffset + 360)%360;
  const accentChroma = policy.secondaryChroma*.65;
  const accentHue = (hue + policy.secondaryHueOffset + 360)%360;
  const notes: string[] = [];
  const configs: Record<ColourFamily, readonly [number,number]> = {
    primary: [hue, Math.min(Math.max(seed.c,.04),policy.primaryChroma)],
    secondary: [secondaryHue, Math.min(Math.max(second?.c ?? .15,.04),policy.secondaryChroma)],
    accent: [accentHue,accentChroma],
    neutral: [hue,0], "tinted-neutral": [hue,policy.neutralChroma],
    success: [145,.15], warning: [85,.15], error: [25,.19], info: [250,.14],
  };
  const families = Object.fromEntries(colourFamilyNames.map(name => {
    const [h,c] = configs[name]; return [name, colourStops.map((stop,i) => {
      const l=lightness[i]!;
      return {stop,...toSrgbHex({l,c,h})};
    })];
  })) as Record<ColourFamily, ColourSwatch[]>;
  return {families,notes, achromaticPrimary: seed.c < .005, achromaticSecondary: second !== null && second.c < .005};
}
