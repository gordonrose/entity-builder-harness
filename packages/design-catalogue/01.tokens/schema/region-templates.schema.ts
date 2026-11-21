import {resolveRegionSizing,objectRecord,exactKeys,DesignConfigurationError} from "@kanbien/design-system/compiler";
import type {RegionTemplate} from "../../region-sizing.types.js";
const safe=(v:unknown):v is string=>typeof v==="string"&&v.length<=64&&/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(v);
const fail=():never=>{throw new DesignConfigurationError("region.invalid","region-templates");};
export function validateRegionTemplates(raw:unknown,tokens:unknown):readonly RegionTemplate[]{
 const root=objectRecord(raw,"region-templates");exactKeys(root,["schema","templates"],"region-templates");
 if(root.schema!=="kanbien.region-templates/v1"||!Array.isArray(root.templates)||root.templates.length<1||root.templates.length>32)return fail();
 const result=root.templates.map(raw=>{
  const p=objectRecord(raw,"region-template");exactKeys(p,["id","version","label","description","parameters","policy"],"region-template");
  if(!safe(p.id)||p.version!==1||typeof p.label!=="string"||!p.label.trim()||p.label.length>80||typeof p.description!=="string"||!p.description.trim()||p.description.length>1200||/[<>\x00-\x1f]/.test(p.label+p.description)||!Array.isArray(p.parameters)||new Set(p.parameters).size!==p.parameters.length)return fail();
  const policy=resolveRegionSizing(p.policy,tokens).policy;
  if(p.parameters.some(k=>typeof k!=="string"||!["size","padding","percent","floor","cap","gutter"].includes(k)||!Object.hasOwn(policy,k)))return fail();
  return {id:p.id,version:1 as const,label:p.label,description:p.description,parameters:p.parameters as string[],policy};
 });
 if(new Set(result.map(r=>r.id)).size!==result.length)return fail();return result;
}
export function selectRegionTemplate(templates:readonly RegionTemplate[],raw:unknown){
 const p=objectRecord(raw,"region-selection");exactKeys(p,["template","version","overrides"],"region-selection");
 const template=templates.find(t=>t.id===p.template);if(!template||p.version!==template.version)return fail();
 const overrides=objectRecord(p.overrides,"region-overrides");exactKeys(overrides,template.parameters,"region-overrides");
 // Product overrides are literal numeric/dimension parameters, never mode/viewport or token references.
 if(Object.values(overrides).some(v=>typeof v!=="number"&&(typeof v!=="string"||v.includes("{"))))return fail();
 return {template:template.id,version:template.version,policy:resolveRegionSizing({...template.policy,...overrides}).policy};
}
