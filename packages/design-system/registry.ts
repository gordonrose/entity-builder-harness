import {LayoutInputError} from "./validation.js";

export interface DesignOption {readonly id:string;readonly label:string}
export interface DesignRegistry {
  readonly schema:"kanbien.runtime-design-registry/v1";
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
  if(!record(raw)||!keys(raw,["schema","productId","defaultDesign","designs"])||raw.schema!=="kanbien.runtime-design-registry/v1"||
    !safeId(raw.productId)||!safeId(raw.defaultDesign)||!Array.isArray(raw.designs)||raw.designs.length<1||raw.designs.length>64)
    throw new LayoutInputError("design.registry");
  const seen=new Set<string>();const designs=raw.designs.map(value=>{
    if(!record(value)||!keys(value,["id","label"])||!safeId(value.id)||seen.has(value.id)||typeof value.label!=="string"||
      value.label.trim()!==value.label||!value.label||value.label.length>80||/[<>\x00-\x1f]/.test(value.label))throw new LayoutInputError("design.registry");
    seen.add(value.id);return Object.freeze({id:value.id,label:value.label});
  });
  if(!seen.has(raw.defaultDesign))throw new LayoutInputError("design.registry");
  return Object.freeze({schema:"kanbien.runtime-design-registry/v1",productId:raw.productId,defaultDesign:raw.defaultDesign,designs:Object.freeze(designs)});
}
