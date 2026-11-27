import {LayoutInputError} from "./validation.js";
export {heightLimitTokens,heightLimitLabels,heightLimitDefinitions,defaultHeightLimits,viewportHeightLimits,validateHeightLimits,resolveHeightLimits,heightAllocationLimits,heightLimitVariables,heightLimitCapability,HeightLimitsError,type HeightLimitToken,type HeightLimits,type HeightMeasurements} from './height-limits';
export const regionSizingModes=["content","fixed","minimum","viewport-minimum","fill-parent","bounded"]as const;
type Base={readonly padding:string};
export type RegionSizingPolicy=Base&(
 {readonly mode:"content"|"fill-parent"}|
 {readonly mode:"fixed"|"minimum";readonly size:string}|
 {readonly mode:"viewport-minimum";readonly viewport:"small"|"dynamic";readonly percent:number;readonly floor:string;readonly cap:string}|
 {readonly mode:"bounded";readonly viewport:"small"|"dynamic";readonly percent:number;readonly gutter:string;readonly cap:string});
export type RegionSizingMap=Readonly<Record<string,RegionSizingPolicy>>;
export const regionId=(v:unknown):v is string=>typeof v==="string"&&v.length<=64&&!["constructor","prototype","__proto__"].includes(v)&&/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(v);
const fail=():never=>{throw new LayoutInputError("layout.region");};
function length(v:unknown,positive=false,spacing=false){
 if(typeof v!=="string"||v.length>32)return fail();const m=/^(0|[1-9]\d*)(\.\d+)?(px|rem)$/.exec(v);if(!m)return fail();
 const amount=Number(m[1]+(m[2]??"")),unit=m[3]!;
 if(!Number.isFinite(amount)||(positive&&amount<=0)||amount>(unit==="px"?(spacing?128:4096):(spacing?8:256)))return fail();
 return {value:v,amount,unit};
}
/** Literal, browser-safe contract. No token aliases, CSS expressions or source metadata. */
export function validateRegionSizing(raw:unknown):RegionSizingPolicy {
 if(typeof raw!=="object"||raw===null||Array.isArray(raw)||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return fail();
 const p=raw as Record<string,unknown>,mode=p.mode;
 if(!regionSizingModes.includes(mode as typeof regionSizingModes[number]))return fail();
 const extra=mode==="fixed"||mode==="minimum"?["size"]:mode==="viewport-minimum"?["viewport","percent","floor","cap"]:mode==="bounded"?["viewport","percent","gutter","cap"]:[];
 const keys=["mode","padding",...extra];if(Object.keys(p).length!==keys.length||Object.keys(p).some(k=>!keys.includes(k)))return fail();
 const padding=length(p.padding,false,true).value;
 if(mode==="content"||mode==="fill-parent")return {mode,padding};
 if(mode==="fixed"||mode==="minimum")return {mode,padding,size:length(p.size,true).value};
 if((p.viewport!=="small"&&p.viewport!=="dynamic")||typeof p.percent!=="number"||!Number.isInteger(p.percent)||p.percent<10||p.percent>100)return fail();
 const cap=length(p.cap,true),viewport=p.viewport,percent=p.percent;
 if(mode==="viewport-minimum"){
  const floor=length(p.floor,true);if(floor.unit!==cap.unit||floor.amount>cap.amount)return fail();
  return {mode,padding,viewport,percent,floor:floor.value,cap:cap.value};
 }
 return {mode:"bounded",padding,viewport,percent,gutter:length(p.gutter,false,true).value,cap:cap.value};
}
/** Closed internal variable map; caller styles are never accepted by LayoutRegion. */
export function regionSizingVariables(raw:unknown){
 const p=validateRegionSizing(raw);
 let size="auto",minimum="0px",maximum="none";
 if(p.mode==="fixed")size=p.size;
 if(p.mode==="minimum")minimum=p.size;
 if(p.mode==="viewport-minimum")minimum=`clamp(${p.floor}, ${p.percent}${p.viewport==="small"?"svh":"dvh"}, ${p.cap})`;
 if(p.mode==="bounded"){const g=length(p.gutter);maximum=`min(${p.cap}, max(0px, calc(${p.percent}${p.viewport==="small"?"svh":"dvh"} - ${g.amount*2}${g.unit})))`;}
 if(p.mode==="fill-parent")size="100%";
 return {"--ds-region-size":size,"--ds-region-minimum":minimum,"--ds-region-maximum":maximum,"--ds-region-padding":p.padding}as const;
}
export const regionSizingFieldGuide={
 mode:"content grows; fixed scrolls at size; minimum grows above size; viewport-minimum grows above its clamped target; fill-parent scrolls within definite parent allocation; bounded grows up to its viewport/cap then scrolls.",
 lengths:"Literal bounded px/rem only. Sizes positive <=4096px/256rem; padding/gutter 0..128px/8rem.",
 viewport:"small uses svh; dynamic uses dvh. Percent is an integer10..100. Floor/cap use matching units and floor<=cap.",
 overflow:"fixed/fill-parent/bounded are scrollable. Their LayoutRegion requires aria-label or aria-labelledby and receives tabindex0 by default.",
}as const;
export {heightMeasurementDefaults} from './height-limits';
