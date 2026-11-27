import {colourRoles,colourVariable,type ColourRole,type HexColour} from "../01.tokens/colour-roles.js";
import {colourRecord,hexColour,ColourInputError} from "../01.tokens/schema/colour.schema.js";
import {colourId} from "../01.tokens/schema/direction-colour.schema.js";
import {validateDarkSurfaces,validateDesertSurfaces,type ColourTheme} from "../01.tokens/schema/colour-themes.schema.js";
import {validateColourPairs} from "../02.resolvers/colour/validateColourPairs.js";
export const colourwayThemes=["light","dark","desert"] as const;
export const colourwayEngineVersion="authored-colourway-v1";
export type ColourwayRoles=Readonly<Record<ColourRole,HexColour>>;
export interface Colourway {readonly schema:"kanbien.colourway/v1";readonly id:string;readonly direction:string;readonly themes:Readonly<Record<ColourTheme,ColourwayRoles>>}
export interface RuntimeColourwayDefinition {readonly schema:"kanbien.runtime-colourway/v1";readonly productId:string;readonly designId:string;readonly recipe:string;readonly recipeVersion:1;readonly engineVersion:typeof colourwayEngineVersion;readonly selection:{readonly theme:ColourTheme};readonly colourway:Colourway}
const theme=(raw:unknown):ColourTheme=>{if(!(colourwayThemes as readonly unknown[]).includes(raw))throw new ColourInputError();return raw as ColourTheme;};
export function validateColourway(raw:unknown):Colourway {
 const p=colourRecord(raw,["schema","id","direction","themes"]);if(p.schema!=="kanbien.colourway/v1")throw new ColourInputError();
 const id=colourId(p.id),direction=colourId(p.direction);if(!id.startsWith(direction+"--"))throw new ColourInputError();
 const rawThemes=colourRecord(p.themes,colourwayThemes),themes=Object.fromEntries(colourwayThemes.map(name=>{
  const values=colourRecord(rawThemes[name],colourRoles),roles=Object.fromEntries(colourRoles.map(role=>[role,hexColour(values[role])])) as Record<ColourRole,HexColour>;
  validateColourPairs(roles);const surfaces={page:roles["surface.page"],section:roles["surface.section"],raised:roles["surface.raised"]};
  if(name==="dark")validateDarkSurfaces({...surfaces,banner:roles["banner.background"]});if(name==="desert")validateDesertSurfaces(surfaces);
  return [name,Object.freeze(roles)];
 })) as Record<ColourTheme,ColourwayRoles>;
 return Object.freeze({schema:"kanbien.colourway/v1",id,direction,themes:Object.freeze(themes)});
}
export function resolveColourway(rawTheme:unknown,rawColourway:unknown){
 const selected=theme(rawTheme),colourway=validateColourway(rawColourway),roles=colourway.themes[selected];
 const surfacePalette=Object.fromEntries((["page","section","raised","banner"] as const).map(name=>[name,{hex:roles[name==="banner"?"banner.background":(`surface.${name}` as ColourRole)],source:"authored-colourway"as const}]));
 return {engineVersion:colourwayEngineVersion,selection:{theme:selected},requested:{primary:undefined},resolved:{primary:roles["action.primary.background"],secondary:roles["action.secondary.background"],theme:selected},mapping:null,roles,pairs:validateColourPairs(roles),surfacePalette,variables:Object.fromEntries(colourRoles.map(role=>[colourVariable(role),roles[role]])) as Record<string,HexColour>};
}
export function defineRuntimeColourway(raw:unknown):RuntimeColourwayDefinition {
 const p=colourRecord(raw,["schema","productId","designId","recipe","recipeVersion","engineVersion","selection","colourway"]),colourway=validateColourway(p.colourway),selection=colourRecord(p.selection,["theme"]);
 if(p.schema!=="kanbien.runtime-colourway/v1"||p.recipe!==colourway.id||p.recipeVersion!==1||p.engineVersion!==colourwayEngineVersion)throw new ColourInputError();
 return Object.freeze({schema:"kanbien.runtime-colourway/v1",productId:colourId(p.productId),designId:colourId(p.designId),recipe:colourway.id,recipeVersion:1,engineVersion:colourwayEngineVersion,selection:Object.freeze({theme:theme(selection.theme)}),colourway});
}
export const colourwayFieldGuide={themes:"Exactly light/dark/desert; each contains all28 semantic roles as literal opaque HEX. Every theme passes26 existing contrast pairs; dark/desert retain shared surface bounds.",resolution:"Select an entire authored theme without hue rotation, ramp selection, automatic ink substitution or contrast repair. Invalid authored sets reject.",selection:"Runtime has theme only, no seed/secondary override. Catalogue/product chooses the complete colourway; original generator contracts stay unchanged."}as const;
