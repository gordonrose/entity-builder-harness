import {layoutProfiles} from "../01.tokens/generated/layout-profiles.js";
import {selectLayoutTreatment} from "./profile.js";
export {layoutProfiles};
export type {LayoutDirection,LayoutVariant} from "./profile.js";
export function resolveLayoutTreatment(selection:unknown){return selectLayoutTreatment(layoutProfiles,selection);}
