import {validatePageLayout,pagePolicyKeys,LayoutInputError,type PageLayoutPolicy} from "@kanbien/design-system/page-layout";
export type LayoutVariant={readonly id:string;readonly label:string;readonly rationale:string;readonly policy:PageLayoutPolicy};
export interface LayoutDirection {readonly id:string;readonly label:string;readonly intent:string;readonly allowed:Readonly<Record<typeof pagePolicyKeys[number],readonly unknown[]>>;readonly variants:readonly LayoutVariant[]}
const fail=():never=>{throw new LayoutInputError("layout.page");};
function record(raw:unknown){if(!raw||typeof raw!=="object"||Array.isArray(raw)||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return fail();return raw as Record<string,unknown>;}
function closed(raw:unknown,keys:readonly string[]){const p=record(raw);if(Object.keys(p).length!==keys.length||Object.keys(p).some(k=>!keys.includes(k)))return fail();return p;}
const text=(v:unknown,max=1200)=>{if(typeof v!=="string"||!v.trim()||v.length>max||/[<>\x00-\x1f]/.test(v))return fail();return v;};
const id=(v:unknown)=>{const s=text(v,64);if(!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(s)||["constructor","prototype"].includes(s))return fail();return s;};
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b);
export function validateLayoutProfiles(raw:unknown):readonly LayoutDirection[]{
 const root=closed(raw,["schema","directions"]);if(root.schema!=="kanbien.layout-directions/v1"||!Array.isArray(root.directions)||root.directions.length<1||root.directions.length>32)return fail();
 const directions=root.directions.map(value=>{
  const d=closed(value,["id","label","intent","allowed","variants"]),allowedRaw=closed(d.allowed,pagePolicyKeys);
  if(!Array.isArray(d.variants)||d.variants.length!==2)return fail();
  const variants=d.variants.map(v=>{const p=closed(v,["id","label","rationale","policy"]);return Object.freeze({id:id(p.id),label:text(p.label,80),rationale:text(p.rationale),policy:validatePageLayout(p.policy)});});
  if(new Set(variants.map(v=>v.id)).size!==2||!variants.some(v=>v.id==="editorial")||!variants.some(v=>v.id==="campaign"))return fail();
  const permissive={...variants[0]!.policy,readingMax:"32rem",wideMax:"120rem",sectionSpace:"8rem",cardPadding:"0.5rem"};
  const allowed=Object.fromEntries(pagePolicyKeys.map(key=>{const a=allowedRaw[key];if(!Array.isArray(a)||a.length<1||a.length>8)return fail();const checked=a.map(value=>validatePageLayout({...permissive,[key]:value})[key]);if(new Set(checked.map(v=>JSON.stringify(v))).size!==checked.length)return fail();return [key,Object.freeze(checked)];})) as LayoutDirection["allowed"];
  for(const v of variants)for(const key of pagePolicyKeys)if(!allowed[key].some(a=>same(a,v.policy[key])))return fail();
  return Object.freeze({id:id(d.id),label:text(d.label,100),intent:text(d.intent),allowed:Object.freeze(allowed),variants:Object.freeze(variants)});
 });
 if(new Set(directions.map(d=>d.id)).size!==directions.length)return fail();return Object.freeze(directions);
}
export function selectLayoutTreatment(profiles:readonly LayoutDirection[],raw:unknown){
 const p=closed(raw,["direction","variant","overrides"]),direction=profiles.find(d=>d.id===p.direction),variant=direction?.variants.find(v=>v.id===p.variant);if(!direction||!variant)return fail();
 const overrides=record(p.overrides);if(Object.keys(overrides).some(k=>!pagePolicyKeys.includes(k as typeof pagePolicyKeys[number])))return fail();
 const policy=validatePageLayout({...variant.policy,...overrides});for(const k of pagePolicyKeys)if(!direction.allowed[k].some(v=>same(v,policy[k])))return fail();
 return Object.freeze({direction:direction.id,variant:variant.id,rationale:variant.rationale,policy});
}
export const layoutProfileFieldGuide={allowed:"All nine policy keys; each has1..8 approved literal values. Variants and overrides must stay within them.",variants:"Exactly editorial/campaign, each with complete checked policy and rationale. No percentage fit or personality-certification claim.",overrides:"Partial top-level values, never schema or arbitrary CSS. Revalidate allowed membership and whole-policy constraints after merging."} as const;
