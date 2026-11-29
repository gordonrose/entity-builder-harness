import type {ColourRole, HexColour} from "../../01.tokens/colour-roles.js";
import {ColourInputError} from "../../01.tokens/schema/colour.schema.js";
import {contrastRatio} from "./convertColour.js";
export interface ColourPair {readonly label: string; readonly foreground: ColourRole; readonly background: ColourRole; readonly minimum: number; readonly ratio: number}
export function validateColourPairs(roles: Readonly<Record<ColourRole, HexColour>>): ColourPair[] {
  const pairs: ColourPair[] = [];
  const add = (label: string, foreground: ColourRole, background: ColourRole, minimum=4.5) => {
    const ratio = contrastRatio(roles[foreground],roles[background]);
    if (ratio < minimum) throw new ColourInputError();
    pairs.push({label,foreground,background,minimum,ratio});
  };
  for (const surface of ["surface.page","surface.section","surface.raised"] as const) {
    for (const text of ["text.primary","text.secondary","text.link"] as const) add(text+" / "+surface,text,surface);
    for (const cue of ["border.control","focus.ring"] as const) add(cue+" / "+surface,cue,surface,3);
  }
  for (const state of ["background","hover","active"] as const) add("Primary action / "+state,"action.primary.foreground",`action.primary.${state}`);
  add("Secondary action","action.secondary.foreground","action.secondary.background");
  add("Banner","banner.foreground","banner.background");
  add("Accent","accent.foreground","accent.background");
  add("Subtle accent","accent.on-subtle","accent.subtle");
  for (const status of ["success","warning","error","info"] as const) add(status,`status.${status}.foreground`,`status.${status}.background`);
  return pairs;
}
