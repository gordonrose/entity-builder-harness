import {LayoutInputError} from "./validation.js";
import {validateRegionSizing,regionId,type RegionSizingMap} from "./region-sizing.js";
import {validateShellLayout,type ShellLayoutMap} from "./shell-layout.js";
export const defaultDesignScopeOptions=Object.freeze({settingsTypography:true});

export interface DesignOption {readonly id:string;readonly label:string;readonly regions?:RegionSizingMap;readonly shells?:ShellLayoutMap}
export interface DesignRegistry {
  readonly schema:"kanbien.runtime-design-registry/v1"|"kanbien.runtime-design-registry/v2"|"kanbien.runtime-design-registry/v3";
  readonly productId:string;
  readonly defaultDesign:string;
  readonly designs:readonly DesignOption[];
}
const safeId=(v:unknown):v is string=>typeof v==="string"&&v.length<=64&&/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(v);
const record=(v:unknown):v is Record<string,unknown>=>typeof v==="object"&&v!==null&&!Array.isArray(v)&&[Object.prototype,null].includes(Object.getPrototypeOf(v));
function keys(v:Record<string,unknown>,expected:readonly string[]){return Object.keys(v).length===expected.length&&Object.keys(v).every(k=>expected.includes(k));}
/** Validate and detach a small compiled selection registry, never raw CSS/tokens. */
export function defineDesignRegistry<const T extends DesignRegistry>(raw:T):T;
export function defineDesignRegistry(raw:unknown):DesignRegistry;
export function defineDesignRegistry(raw:unknown):DesignRegistry {
  if(!record(raw)||!keys(raw,["schema","productId","defaultDesign","designs"])||!["kanbien.runtime-design-registry/v1","kanbien.runtime-design-registry/v2","kanbien.runtime-design-registry/v3"].includes(String(raw.schema))||
    !safeId(raw.productId)||!safeId(raw.defaultDesign)||!Array.isArray(raw.designs)||raw.designs.length<1||raw.designs.length>64)
    throw new LayoutInputError("design.registry");
  const seen=new Set<string>();const designs=raw.designs.map(value=>{
    if(!record(value)||!keys(value,raw.schema==="kanbien.runtime-design-registry/v3"?["id","label","regions","shells"]:raw.schema==="kanbien.runtime-design-registry/v2"?["id","label","regions"]:["id","label"])||!safeId(value.id)||seen.has(value.id)||typeof value.label!=="string"||
      value.label.trim()!==value.label||!value.label||value.label.length>80||/[<>\x00-\x1f]/.test(value.label))throw new LayoutInputError("design.registry");
    let regions:RegionSizingMap|undefined;
    if(raw.schema!=="kanbien.runtime-design-registry/v1"){
     if(!record(value.regions)||Object.keys(value.regions).length>32||Object.keys(value.regions).some(k=>!regionId(k)))throw new LayoutInputError("design.registry");
     try{regions=Object.freeze(Object.fromEntries(Object.entries(value.regions).map(([id,policy])=>[id,Object.freeze(validateRegionSizing(policy))])));}catch{throw new LayoutInputError("design.registry");}
    }
    let shells:ShellLayoutMap|undefined;
    if(raw.schema==="kanbien.runtime-design-registry/v3"){
      if(!record(value.shells)||Object.keys(value.shells).length>16||Object.keys(value.shells).some(k=>!regionId(k)))throw new LayoutInputError("design.registry");
      try{shells=Object.freeze(Object.fromEntries(Object.entries(value.shells).map(([id,policy])=>[id,validateShellLayout(policy)])));}catch{throw new LayoutInputError("design.registry");}
    }
    seen.add(value.id);return Object.freeze({id:value.id,label:value.label,...(regions?{regions}:{}),...(shells?{shells}:{})});
  });
  if(!seen.has(raw.defaultDesign))throw new LayoutInputError("design.registry");
  return Object.freeze({schema:raw.schema as DesignRegistry["schema"],productId:raw.productId,defaultDesign:raw.defaultDesign,designs:Object.freeze(designs)});
}
