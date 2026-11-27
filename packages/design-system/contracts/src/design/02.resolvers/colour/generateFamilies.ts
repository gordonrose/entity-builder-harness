import type {HexColour} from "../../01.tokens/colour-roles.js";
import type {LegacyColourPolicy,HarmonyColourPolicy, ColourSelection} from "../../01.tokens/schema/colour.schema.js";
import {isHarmonyPolicy} from "../../01.tokens/schema/colour.schema.js";
import {toOklch, toSrgbHex} from "./convertColour.js";
export const colourStops = [50,100,200,300,400,500,600,700,800,900,950] as const;
const lightness = [.99,.96,.92,.86,.78,.68,.58,.48,.38,.28,.18];
export const colourFamilyNames = ["primary","secondary","accent","neutral","tinted-neutral","success","warning","error","info"] as const;
export type ColourFamily = (typeof colourFamilyNames)[number];
export interface ColourSwatch {readonly stop: number; readonly hex: HexColour; readonly gamutReduced: boolean}
export function generateFamilies(selection: ColourSelection, policy: LegacyColourPolicy|HarmonyColourPolicy) {
  const seed = toOklch(selection.primary), second = selection.secondary ? toOklch(selection.secondary) : null;
  const hue = seed.c < .005 ? policy.referenceHue : seed.h;
  const secondaryHue = second && second.c >= .005 ? second.h : (hue + policy.secondaryHueOffset + 360)%360;
  const harmony = isHarmonyPolicy(policy);
  let accentChroma = harmony ? policy.accentChroma : policy.secondaryChroma*.65;
  const accentHue = (hue + (harmony ? policy.accentHueOffset : policy.secondaryHueOffset) + 360)%360;
  const notes: string[] = [];
  if (harmony && second) {
    // A supplied companion is an anchor, not a seed we silently rotate away.
    accentChroma = Math.min(accentChroma,Math.max(.025,second.c*.7));
    const distance = Math.min(Math.abs(accentHue-secondaryHue),360-Math.abs(accentHue-secondaryHue));
    if(distance < 30) accentChroma *= .75;
    notes.push("Explicit secondary hue retained; accent chroma restrained relative to its chroma and hue proximity.");
  }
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
      const scale=harmony && !["success","warning","error","info"].includes(name)
        ? l>.68 ? policy.highlightChroma+(1-policy.highlightChroma)*((1-l)/.32)**2
          : policy.shadowChroma+(1-policy.shadowChroma)*(l/.68)**2 : 1;
      return {stop,...toSrgbHex({l,c:c*scale,h})};
    })];
  })) as Record<ColourFamily, ColourSwatch[]>;
  return {families,notes, achromaticPrimary: seed.c < .005, achromaticSecondary: second !== null && second.c < .005};
}
