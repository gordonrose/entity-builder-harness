import { DesignConfigurationError, exactKeys, objectRecord } from "./tokens.schema.js";
import type { CatalogueFont } from "./font-catalogue.schema.js";
const roles = ["banner","heading","reading","interface"] as const;
export interface FontCuration { id:string; description:string; features:string[]; roles:(typeof roles[number])[]; limitations:string; companions:string[]; source:string }
function fail():never { throw new DesignConfigurationError("catalogue.shape","font-curation"); }
function prose(value:unknown):value is string { return typeof value==="string" && value.trim().length>0 && value.length<=1200 && !/[<>\u0000-\u001f]/.test(value); }
export function validateFontCuration(raw:unknown,catalogue:readonly CatalogueFont[]):FontCuration[] {
 const root=objectRecord(raw,"font-curation");exactKeys(root,["schema","fonts"],"font-curation");
 if(root.schema!=="kanbien.font-curation/v2"||!Array.isArray(root.fonts)||root.fonts.length<1||root.fonts.length>256)return fail();
 const seen=new Set<string>();
 return root.fonts.map(raw=>{
  const value=objectRecord(raw,"font-curation");exactKeys(value,["id","description","features","roles","limitations","companions","source"],"font-curation");
  if(typeof value.id!=="string"||seen.has(value.id)||!catalogue.some(f=>f.id===value.id&&f.delivery==="bundled"))return fail();
  seen.add(value.id);
  if(!prose(value.description)||!prose(value.limitations)||!Array.isArray(value.features)||value.features.length<1||value.features.length>8||
   value.features.some(f=>typeof f!=="string"||!/^[a-z][a-z-]{0,39}$/.test(f))||new Set(value.features).size!==value.features.length||
   !Array.isArray(value.roles)||value.roles.length<1||value.roles.some(role=>!roles.includes(role))||new Set(value.roles).size!==value.roles.length||
   !Array.isArray(value.companions)||value.companions.length<1||value.companions.length>8||new Set(value.companions).size!==value.companions.length||
   value.companions.some(id=>id===value.id||!catalogue.some(f=>f.id===id&&f.delivery==="bundled"))||
   typeof value.source!=="string"||value.source.length>300||
   !/^https:\/\/(?:raw\.githubusercontent\.com\/google\/fonts\/main\/ofl\/[a-z0-9]+\/DESCRIPTION\.en_us\.html|design\.google\/library\/spectral-new-screen-first-typeface)$/.test(value.source))return fail();
  return value as unknown as FontCuration;
 });
}
