import type { HexColour } from "../colour-roles.js";
import {validateDirectionColourPolicy,type DirectionColourPolicy} from "./direction-colour.schema.js";
import {validateThemedColourPolicy,type ThemedColourPolicy,type ColourTheme} from "./colour-themes.schema.js";
import {colourStrategies,type ColourStrategy} from "./colour-strategies.js";
export {colourStrategies,type ColourStrategy} from "./colour-strategies.js";

import {ColourInputError,colourRecord,hexColour} from '../../colour/values.js';
export {ColourInputError,colourRecord,hexColour} from '../../colour/values.js';
export interface LegacyColourPolicy {
  readonly primaryChroma: number;
  readonly secondaryChroma: number;
  readonly neutralChroma: number;
  readonly secondaryHueOffset: number;
  readonly referenceHue: number;
  readonly surfaceTone: number;
  readonly treatment: "quiet" | "tinted" | "contrast";
}
export interface HarmonyColourPolicy extends LegacyColourPolicy {
  readonly schema: "kanbien.colour-policy/v2";
  readonly strategy: ColourStrategy;
  readonly application: "light" | "inverse";
  readonly accentChroma: number;
  readonly accentHueOffset: number;
  readonly accentUsage: "subtle" | "bold";
  readonly highlightChroma: number;
  readonly shadowChroma: number;
}
export type ColourPolicy = LegacyColourPolicy | HarmonyColourPolicy | DirectionColourPolicy | ThemedColourPolicy;
export function isThemedPolicy(policy:ColourPolicy):policy is ThemedColourPolicy {
 return "schema"in policy&&(policy.schema==="kanbien.colour-policy/v5"||policy.schema==="kanbien.colour-policy/v6");
}
export function isDirectionPolicy(policy:ColourPolicy):policy is DirectionColourPolicy {
 return "schema"in policy&&(policy.schema==="kanbien.colour-policy/v3"||policy.schema==="kanbien.colour-policy/v4");
}
export function isHarmonyPolicy(policy: ColourPolicy): policy is HarmonyColourPolicy {
  return "schema" in policy && policy.schema === "kanbien.colour-policy/v2";
}
export interface ColourSelection {
  readonly primary: HexColour;
  readonly secondary: HexColour | null;
  readonly theme: ColourTheme;
}
export function validateColourSelection(raw: unknown): ColourSelection {
  const selection=validateThemedColourSelection(raw);
  if(selection.theme!=="light")throw new ColourInputError();
  return selection;
}
export function validateThemedColourSelection(raw:unknown):ColourSelection {
  const v = colourRecord(raw, ["primary", "secondary", "theme"]);
  if (v.theme !== "light"&&v.theme!=="dark"&&v.theme!=="desert") throw new ColourInputError();
  return {primary: hexColour(v.primary), secondary: v.secondary === null ? null : hexColour(v.secondary), theme:v.theme};
}
export function validateColourPolicy(raw: unknown): ColourPolicy {
  if(typeof raw==="object"&&raw!==null&&"schema"in raw&&["kanbien.colour-policy/v5","kanbien.colour-policy/v6"].includes(String(raw.schema)))return validateThemedColourPolicy(raw);
  if(typeof raw==="object"&&raw!==null&&"schema"in raw&&["kanbien.colour-policy/v3","kanbien.colour-policy/v4"].includes(String(raw.schema)))return validateDirectionColourPolicy(raw);
  const harmony = typeof raw === "object" && raw !== null && "schema" in raw;
  const v = colourRecord(raw, ["primaryChroma", "secondaryChroma", "neutralChroma", "secondaryHueOffset", "referenceHue", "surfaceTone", "treatment",
    ...(harmony ? ["schema", "strategy", "application", "accentChroma", "accentHueOffset", "accentUsage", "highlightChroma", "shadowChroma"] : [])]);
  for (const [key, min, max] of [["primaryChroma", .02, .3], ["secondaryChroma", .02, .3], ["neutralChroma", 0, .04],
    ["secondaryHueOffset", -180, 180], ["referenceHue", 0, 360], ["surfaceTone", 0, 2]] as const) {
    const n = v[key]; if (typeof n !== "number" || !Number.isFinite(n) || n < min || n > max) throw new ColourInputError();
  }
  if (!Number.isInteger(v.surfaceTone) || typeof v.treatment !== "string" || !["quiet", "tinted", "contrast"].includes(v.treatment)) throw new ColourInputError();
  if (harmony) {
    if (v.schema !== "kanbien.colour-policy/v2" || !colourStrategies.includes(v.strategy as ColourStrategy) ||
      typeof v.application!=="string" || !["light", "inverse"].includes(v.application) || typeof v.accentUsage!=="string" || !["subtle", "bold"].includes(v.accentUsage) ||
      (v.strategy === "inverse-contrast") !== (v.application === "inverse")) throw new ColourInputError();
    for (const [key,min,max] of [["accentChroma",.01,.3],["accentHueOffset",-180,180],["highlightChroma",.05,1],["shadowChroma",.1,1]] as const) {
      const n=v[key]; if(typeof n!=="number" || !Number.isFinite(n) || n<min || n>max) throw new ColourInputError();
    }
    const secondary = Math.abs(v.secondaryHueOffset as number), accent = Math.abs(v.accentHueOffset as number);
    if ((v.strategy === "same-hue" && (secondary !== 0 || accent !== 0)) ||
      (v.strategy === "nearby-hue" && (secondary > 45 || accent > 45 || accent === 0)) ||
      (["contrasting-accent","high-contrast-accent"].includes(String(v.strategy)) && accent < 90) ||
      (v.strategy === "muted-accent" && (v.accentChroma as number) > (v.primaryChroma as number)*.65) ||
      (v.strategy === "high-contrast-accent" && v.accentUsage !== "bold")) throw new ColourInputError();
  }
  return v as unknown as ColourPolicy;
}
