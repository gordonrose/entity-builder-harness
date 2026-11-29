import {colourRecord,validateColourPolicy,validateColourSelection,validateThemedColourSelection,ColourInputError,isHarmonyPolicy,isDirectionPolicy,isThemedPolicy,type ColourPolicy,type ColourSelection} from "../01.tokens/schema/colour.schema.js";
import {colourEngineVersion,colourThemeEngineVersion,colourDesertEngineVersion} from "../02.resolvers/colour/resolveColourRoles.js";
import {resolveColours} from '../02.resolvers/colour/resolveColourRoles.js';
import {defineRuntimeColourway,resolveColourway,type RuntimeColourwayDefinition} from './colourways.js';
import type {HexColour} from '../01.tokens/colour-roles.js';
import type {ColourTheme} from '../01.tokens/schema/colour-themes.schema.js';
export function resolveRuntimeColours(definition:RuntimeColourDefinition|RuntimeColourwayDefinition,theme?:ColourTheme,primary?:HexColour){
 if(definition.schema==='kanbien.runtime-colourway/v1'){
  const checked=defineRuntimeColourway(definition);if(primary!==undefined)throw new ColourInputError();return resolveColourway(theme??checked.selection.theme,checked.colourway);
 }
 const checked=defineRuntimeColour(definition);return resolveColours({...checked.selection,primary:primary??checked.selection.primary,theme:theme??checked.selection.theme},checked.policy);
}
export interface RuntimeColourDefinition {
 readonly schema:"kanbien.runtime-colour/v1"|"kanbien.runtime-colour/v2"|"kanbien.runtime-colour/v3"|"kanbien.runtime-colour/v4"|"kanbien.runtime-colour/v5";readonly productId:string;readonly designId:string;
 readonly recipe:string;readonly recipeVersion:number;readonly engineVersion:typeof colourEngineVersion|typeof colourThemeEngineVersion|typeof colourDesertEngineVersion;
 readonly selection:ColourSelection;readonly policy:ColourPolicy;
}
export function defineRuntimeColour(raw:unknown):RuntimeColourDefinition {
 const value=colourRecord(raw,["schema","productId","designId","recipe","recipeVersion","engineVersion","selection","policy"]);
 const safe=(v:unknown):v is string=>typeof v==="string"&&v.length<=80&&/^[a-z][a-z0-9-]*$/.test(v);
 const policy=validateColourPolicy(value.policy);
 const base=isThemedPolicy(policy)?policy.themes.light:policy;
 const direction=isDirectionPolicy(base),composition=direction&&base.schema==="kanbien.colour-policy/v4",version=composition?4:direction?3:isHarmonyPolicy(base)?2:1;
 const desert=isThemedPolicy(policy)&&policy.schema==="kanbien.colour-policy/v6";
 const schema=desert?"kanbien.runtime-colour/v5"as const:isThemedPolicy(policy)?"kanbien.runtime-colour/v4"as const:composition?"kanbien.runtime-colour/v3"as const:direction?"kanbien.runtime-colour/v2"as const:"kanbien.runtime-colour/v1"as const;
 const engineVersion=desert?colourDesertEngineVersion:isThemedPolicy(policy)?colourThemeEngineVersion:colourEngineVersion;
 const selection=isThemedPolicy(policy)?validateThemedColourSelection(value.selection):validateColourSelection(value.selection);
 if(selection.theme!=="light"&&!isThemedPolicy(policy))throw new ColourInputError();
 if(selection.theme==="desert"&&!desert)throw new ColourInputError();
 if(direction&&value.recipe!==base.direction+"--"+base.strategy)throw new ColourInputError();
 if(value.schema!==schema||!safe(value.productId)||!safe(value.designId)||!safe(value.recipe)||value.recipeVersion!==version||value.engineVersion!==engineVersion)throw new ColourInputError();
 const freeze=<T,>(v:T):T=>{if(v&&typeof v==="object"){for(const child of Object.values(v))freeze(child);Object.freeze(v);}return v;};
 return freeze({schema,productId:value.productId,designId:value.designId,recipe:value.recipe,
  recipeVersion:version,engineVersion,selection,policy:{...policy}});
}
