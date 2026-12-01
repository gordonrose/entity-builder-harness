import {LayoutInputError} from './validation.js';
import {colourRoles,type ColourRole} from './01.tokens/colour-roles.js';

/** Shared closed-shape checks for per-element field settings; every failure is fields.policy. */
export const fail=():never=>{throw new LayoutInputError('fields.policy');};
export function shape(raw:unknown,keys:readonly string[],required=keys){
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return fail();
 const p=raw as Record<string,unknown>;
 if(Object.keys(p).some(k=>!keys.includes(k))||required.some(k=>!Object.hasOwn(p,k)))return fail();
 return p;
}
export function number(value:unknown,min:number,max:number,integer=false):number{
 if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max||integer&&!Number.isInteger(value))return fail();return value;
}
export function role(value:unknown):ColourRole{if(!colourRoles.includes(value as ColourRole))return fail();return value as ColourRole;}
export function member<T extends string>(value:unknown,allowed:readonly T[]):T{if(!allowed.includes(value as T))return fail();return value as T;}
