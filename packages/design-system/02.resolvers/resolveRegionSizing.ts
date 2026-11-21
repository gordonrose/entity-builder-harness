import {tokenMap,DesignConfigurationError} from "../01.tokens/schema/tokens.schema.js";
import {validateRegionSizing,regionSizingVariables} from "../region-sizing.js";
/** Build-time only: resolve one-level semantic references before runtime validation. */
export function resolveRegionSizing(raw:unknown,rawTokens:unknown={}){
 try{
  const tokens=tokenMap(rawTokens,"region-sizing"),p=raw as Record<string,unknown>;
  if(!p||typeof p!=="object"||Array.isArray(p)||![Object.prototype,null].includes(Object.getPrototypeOf(p)))throw Error();
  if(Object.keys(tokens).some(k=>!k.startsWith("region.")))throw Error();
  const resolved=Object.fromEntries(Object.entries(p).map(([key,value])=>{
   if(typeof value!=="string"||!value.startsWith("{"))return[key,value];
   const match=/^\{(region\.[a-z][a-z0-9.-]*)\}$/.exec(value),token=match&&tokens[match[1]!];if(!token||token.$value.startsWith("{"))throw Error();
   return[key,token.$value];
  }));
  const policy=validateRegionSizing(resolved);return {policy,variables:regionSizingVariables(policy)};
 }catch{throw new DesignConfigurationError("region.invalid","region-sizing");}
}
