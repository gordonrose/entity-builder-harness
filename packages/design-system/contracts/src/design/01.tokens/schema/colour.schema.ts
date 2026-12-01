import type { HexColour } from "../colour-roles.js";
import {validateDirectionColourPolicy,type DirectionColourPolicy} from "./direction-colour.schema.js";
import {validateThemedColourPolicy,type ThemedColourPolicy,type ColourTheme} from "./colour-themes.schema.js";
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
export type ColourPolicy = LegacyColourPolicy | DirectionColourPolicy | ThemedColourPolicy;
export function isThemedPolicy(policy:ColourPolicy):policy is ThemedColourPolicy {
 return "schema"in policy&&(policy.schema==="kanbien.colour-policy/v5"||policy.schema==="kanbien.colour-policy/v6");
}
export function isDirectionPolicy(policy:ColourPolicy):policy is DirectionColourPolicy {
 return "schema"in policy&&(policy.schema==="kanbien.colour-policy/v3"||policy.schema==="kanbien.colour-policy/v4");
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
  const v = colourRecord(raw, ["primaryChroma", "secondaryChroma", "neutralChroma", "secondaryHueOffset", "referenceHue", "surfaceTone", "treatment"]);
  for (const [key, min, max] of [["primaryChroma", .02, .3], ["secondaryChroma", .02, .3], ["neutralChroma", 0, .04],
    ["secondaryHueOffset", -180, 180], ["referenceHue", 0, 360], ["surfaceTone", 0, 2]] as const) {
    const n = v[key]; if (typeof n !== "number" || !Number.isFinite(n) || n < min || n > max) throw new ColourInputError();
  }
  if (!Number.isInteger(v.surfaceTone) || typeof v.treatment !== "string" || !["quiet", "tinted", "contrast"].includes(v.treatment)) throw new ColourInputError();
  return v as unknown as ColourPolicy;
}
